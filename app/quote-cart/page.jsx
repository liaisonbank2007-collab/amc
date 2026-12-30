// app/quote-cart/page.jsx
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { inr } from "../../lib/format";
import CartHero from "../../components/CartHero";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

// import AMCNavbar from "@/components/Navbar/Navbar.jsx";
import { addToCart, appendToCartItem, removeSubItem } from "@/lib/cart";
import styles from "./cart.module.scss";
import { useToast } from "@/components/providers/ToastProvider";
import { hasUnitControl, hasVisitControl } from "../../lib/visibility";
import BankAccountPaymentModal from "../../components/modals/BankAccountPaymentModal";
import {
  computeItemAmount,
  lineTotal,
  getDiscountForDuration,
  DURATION_OPTIONS,
  monthsToDurationValue,
  durationValueToMonths,
  getScaledVisits,
  getCertificationChargeAmount,
} from "../../lib/calculations";
import { buildPrintUrl, showQuoteSuccessAlert } from "../../lib/api";
import { isUserLoggedIn } from "@/lib/auth";

import useCart from "../../hooks/useCart";

import EmptyCart from "../../components/EmptyCart";
import QuoteSuccess from "../../components/QuoteSuccess";
import CartItem from "../../components/CartItem";
import CartSummary from "../../components/CartSummary";
import AddItemsModal from "../../components/modals/AddItemsModal";
import LineAddModal from "../../components/modals/LineAddModal";
import QuoteModal from "../../components/modals/QuoteModal";

const API_URL = `${(process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/+$/, "")}/items`;
const QUOTE_API = `${(process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/+$/, "")}/amc/quotation`;
const SALES_ORDER_API =
  `${(process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/+$/, "")}/amc/sales-order-payment-request`;
const RAZORPAY_CHECKOUT_API = "/api/method/get_razorpay_checkout_details";
const DEFAULT_SHARE_KEY = "592d628310f9ca4:771d1d8baf778fc";

const CART_STORAGE_KEY = "amc_cart";

const SWAL_CLASSES = {
  popup: "amc-quote-swal-popup",
  title: "amc-quote-swal-title",
  confirmButton: "amc-quote-swal-btn",
  cancelButton: "amc-quote-swal-btn",
};

// ---------- helpers ----------

function readRawCart() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function parseFrappeError(raw, status) {
  let detail = `HTTP ${status}`;
  try {
    const j = JSON.parse(raw);
    if (j._server_messages) {
      const msgs = JSON.parse(j._server_messages);
      detail = msgs
        .map((m) => {
          try {
            return JSON.parse(m).message || m;
          } catch {
            return m;
          }
        })
        .join("\n");
    } else if (j.exception) {
      detail = j.exception;
    } else if (j.error) {
      detail = j.error;
    } else if (j.message) {
      detail =
        typeof j.message === "string" ? j.message : JSON.stringify(j.message);
    }
  } catch {
    detail = raw?.slice(0, 400) || `HTTP ${status}`;
  }
  return detail;
}


async function createSalesOrderFromQuotation(quotationId) {
  console.log("========== SALES ORDER START ==========");
  console.log("Quotation ID:", quotationId);
  console.log("Sales Order API URL:", SALES_ORDER_API);

  if (!quotationId) {
    console.error("Quotation ID is missing");
    return { ok: false, error: "Quotation ID is missing." };
  }

  try {
    const payload = {
      quotation: quotationId,
      share_key: DEFAULT_SHARE_KEY,
    };

    console.log("Sales Order Payload:", payload);

    const res = await fetch(SALES_ORDER_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const raw = await res.text();

    console.log("Sales Order HTTP Status:", res.status);
    console.log("Sales Order Raw Response:", raw);

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      return {
        ok: false,
        error: `Invalid response from Sales Order API: ${raw}`,
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        error: data.message || data.error || raw,
      };
    }

    const msg = data.message || data;

    const soName =
      msg.sales_order ||
      msg.name ||
      msg.data?.name ||
      data.name ||
      null;

    if (!soName) {
      return {
        ok: false,
        error: "API responded, but Sales Order ID was not returned.",
        raw: data,
      };
    }

    console.log("Sales Order Created:", soName);
    console.log("========== SALES ORDER SUCCESS ==========");

    return {
      ok: true,
      name: soName,
      paymentUrl: msg.payment_url || null,
      paymentToken: msg.payment_token || null,
      paymentRequest: msg.payment_request || null,
      raw: data,
    };
  } catch (error) {
    console.error("Sales Order Fetch Error:", error);

    return {
      ok: false,
      error: error.message || String(error),
    };
  }
}


// ---------- Razorpay helpers ----------

async function loadRazorpayScript() {
  if (typeof window === "undefined") return false;
  if (window.Razorpay) return true;
  return new Promise((resolve) => {
    const existing = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      if (window.Razorpay) resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

async function openRazorpayCheckout({ paymentToken, paymentRequest }) {
  if (!paymentToken) {
    return { ok: false, error: "Payment token is missing." };
  }

  const scriptLoaded = await loadRazorpayScript();
  if (!scriptLoaded || !window.Razorpay) {
    return { ok: false, error: "Failed to load Razorpay SDK." };
  }

  let res;
  try {
    res = await fetch(RAZORPAY_CHECKOUT_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        token: paymentToken,
        payment_request: paymentRequest,
        share_key: DEFAULT_SHARE_KEY,
      }),
    });
  } catch (err) {
    return { ok: false, error: `Network error: ${String(err?.message || err)}` };
  }

  const rawText = await res.text();
  let data = {};
  try {
    data = rawText ? JSON.parse(rawText) : {};
  } catch {
    return {
      ok: false,
      error: `Checkout details response was not valid JSON (HTTP ${res.status}).`,
    };
  }

  if (!res.ok || data?.exception || data?._server_messages) {
    return {
      ok: false,
      error: parseFrappeError(rawText, res.status),
    };
  }

  const msg = data?.message || {};

  if (!msg.checkout_ready || !msg.razorpay) {
    return {
      ok: false,
      error: msg.message || "Razorpay checkout is not ready.",
    };
  }

  const { key_id, order_id, amount, currency } = msg.razorpay;

  return new Promise((resolve) => {
    try {
      const rzp = new window.Razorpay({
        key: key_id,
        order_id,
        amount,
        currency,
        name: "DBRE India Pvt Ltd",
        description: `AMC Payment — ${msg.sales_order || ""}`,
        prefill: {
          name: msg.customer_name || "",
        },
        handler: function (response) {
          resolve({
            ok: true,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
            sales_order: msg.sales_order,
            payment_request: msg.payment_request,
          });
        },
        modal: {
          ondismiss: function () {
            resolve({ ok: false, error: "Payment cancelled by user." });
          },
        },
      });

      rzp.on("payment.failed", function (response) {
        resolve({
          ok: false,
          error: response.error?.description || "Payment failed.",
        });
      });

      rzp.open();
    } catch (err) {
      resolve({
        ok: false,
        error: `Could not open Razorpay: ${String(err?.message || err)}`,
      });
    }
  });
}

// ---------- page ----------

const EMPTY_CART = [];

export default function QuoteCartPage() {
  const router = useRouter();

  const {
    cart: cartData,
    mounted,
    setVisits,
    setUnits,
    setSubVisits,
    setSubUnits,
    remove: removeItem,
    clear: clearItems,
    refresh: refreshCart,
    setCertSelected,
    setSubCertSelected,
  } = useCart();
  const cart = Array.isArray(cartData) ? cartData : EMPTY_CART;
  const ready = mounted !== false && Array.isArray(cartData);
  const [delayed, setDelayed] = useState(false);

  useEffect(() => {
    if (ready) return;
    const timer = setTimeout(() => setDelayed(true), 6000);
    return () => clearTimeout(timer);
  }, [ready]);

  // ────────────────────────────────────────────────────────────
  // AUTH GUARD — same check the navbar uses (isUserLoggedIn)
  // ────────────────────────────────────────────────────────────
  const [authChecked, setAuthChecked] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [bankPaymentOpen, setBankPaymentOpen] = useState(false);
  const [bankPaymentDetails, setBankPaymentDetails] = useState(null);

  useEffect(() => {
    let signedIn = false;
    try {
      signedIn = isUserLoggedIn();
    } catch (error) {
      console.error("Unable to check sign-in", error);
    }
    if (signedIn) {
      setAuthed(true);
    } else {
      setAuthed(false);
      router.replace(
        `/login?redirect=${encodeURIComponent("/quote-cart")}`
      );
    }
    setAuthChecked(true);
  }, [router]);

  const [form, setForm] = useState({
    name: "",
    company_name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    property_type: "Commercial",
    shipping_address: "",
    shipping_city: "",
    shipping_state: "",
    shipping_pincode: "",
    shipping_mobile: "",
    shipping_email: "",
    sameAsSite: false,
    duration: "12 Months",
    price_list: "Standard Selling",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [createdQuote, setCreatedQuote] = useState(null);
  const { toast } = useToast();

  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteItems, setQuoteItems] = useState(null);

  const [addOpen, setAddOpen] = useState(false);
  const [lineAddOpen, setLineAddOpen] = useState(false);
  const [lineAddParent, setLineAddParent] = useState(null);

  const [catalog, setCatalog] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(false);
  const [catalogError, setCatalogError] = useState("");
  const [search, setSearch] = useState("");
  const [activeTypes, setActiveTypes] = useState([]);

  const [refreshing, setRefreshing] = useState(false);
  // Service photos are display-only: never change the stored cart or quote payload.
  const [serviceImages, setServiceImages] = useState({});
  useEffect(() => {
    if (!authed) return;
    const controller = new AbortController();
    const base = (process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/+$/, "");
    fetch(`${base}/services`, { signal: controller.signal, headers: { Accept: "application/json" } })
      .then((res) => res.ok ? res.json() : [])
      .then((data) => {
        if (controller.signal.aborted) return;
        const rows = Array.isArray(data) ? data : data?.data;
        if (!Array.isArray(rows)) return;
        const images = Object.create(null);
        rows.forEach((service) => {
          const image = service.serviceImage || service.service_image;
          if (typeof image !== "string" || !image.trim()) return;
          [service.amcType, service.amcTypeName, service.amc_type, service.name]
            .filter(Boolean)
            .forEach((key) => { images[String(key).trim().toLowerCase()] = image; });
        });
        setServiceImages(images);
      })
      .catch(() => {}); // Missing photos must never block checkout.
    return () => controller.abort();
  }, [authed]);

  const getCartImage = (item) =>
    item.itemImage || item.item_image || item.serviceImage || item.service_image ||
    [item.amc_type, item.amc_type_name, item.amcType, item.amcTypeName]
      .filter(Boolean)
      .map((key) => serviceImages[String(key).trim().toLowerCase()])
      .find(Boolean) || "";


  const showToast = useCallback(
    (msg, type = "success") => toast(msg, type),
    [toast]
  );

  useEffect(() => {
    const anyModalOpen = quoteOpen || addOpen || lineAddOpen;
    const original = document.body.style.overflow;
    if (anyModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = original;
    };
  }, [quoteOpen, addOpen, lineAddOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (lineAddOpen) setLineAddOpen(false);
      else if (addOpen) setAddOpen(false);
      else if (quoteOpen && !submitting) setQuoteOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [quoteOpen, addOpen, lineAddOpen, submitting]);

  const shouldFetchCatalog = (addOpen || lineAddOpen) && catalog.length === 0;

  useEffect(() => {
    if (!shouldFetchCatalog) return;
    let cancelled = false;
    setCatalogLoading(true);
    setCatalogError("");
    fetch(API_URL, {
      method: "GET",
      headers: { Accept: "application/json" },
    })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (!Array.isArray(data)) {
          throw new Error("Invalid items API response: expected an array");
        }
        setCatalog(data.map((item) => ({
          ...item,
          item_code: item.itemCode,
          item_name: item.itemName,
          stock_uom: item.uom,
          custom_unit: item.customUnit,
          custom_visit: item.customVisit,
          custom_type: item.customType,
          sector_type: item.sectorType,
          custom_is_view_website: item.customIsViewWebsite,
          amc_type: item.amcType,
          amc_type_name: item.amcTypeName,
          amc_sub_type: item.amcSubType,
          amc_sub_type_name: item.amcSubTypeName,
          price_list: item.priceList,
          rate: Number(item.rate) || 0,
          custom_min_amount: Number(item.customMinAmount) || 0,
          custom_certification_charge: Number(item.customCertificationCharge) || 0,
          currency: item.currency,
          price_uom: item.priceUom,
          custom_max_visit: item.customMaxVisit,
          custom_duration_months: item.customDurationMonths,
          custom_discount_percentage: Number(item.customDiscountPercentage) || 0,
          item_value_cost: item.itemValueCost || [],
        })));
      })
      .catch((err) => {
        console.error("[QuoteCartPage] catalog fetch failed:", err);
        if (!cancelled) setCatalogError("Could not load items. Please retry.");
      })
      .finally(() => {
        if (!cancelled) setCatalogLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [shouldFetchCatalog]);

  const handleRemove = useCallback(
    (itemCode) => {
      removeItem(itemCode);
      showToast("Item removed", "info");
    },
    [removeItem, showToast]
  );

  const handleClear = useCallback(() => {
    if (!confirm("Remove all items from the cart?")) return;
    clearItems();
  }, [clearItems]);

  const handleAddFromCatalog = useCallback(
    (item) => {
      const { custom_duration_months, ...rest } = item;

      const rawMaxVisit = Number(item.custom_max_visit);
      const defaultVisits =
        Number.isFinite(rawMaxVisit) && rawMaxVisit > 0 ? rawMaxVisit : 1;

      addToCart([
        {
          ...rest,
          visits: defaultVisits,
          units: Number(item.custom_unit) || 1,
          selectedDuration: monthsToDurationValue(custom_duration_months),
          _base_months: Number(custom_duration_months) || 1,
          certification_selected: true,
        },
      ]);
      refreshCart();
      showToast(`Added: ${item.item_name || item.item_code}`);
    },
    [refreshCart, showToast]
  );

  const handleAddSubItem = useCallback(
    (item) => {
      if (!lineAddParent) return;

      const rawMaxVisit = Number(item.custom_max_visit);
      const defaultVisits =
        Number.isFinite(rawMaxVisit) && rawMaxVisit > 0 ? rawMaxVisit : 1;

      appendToCartItem(lineAddParent.item_code, {
        ...item,
        visits: defaultVisits,
        units: Number(item.custom_unit) || 1,
        certification_selected: true,
      });
      refreshCart();
      const refreshed = readRawCart().find(
        (c) => c.item_code === lineAddParent.item_code
      );
      if (refreshed) setLineAddParent(refreshed);
      showToast(
        `Added to "${lineAddParent.item_name || lineAddParent.item_code}"`
      );
    },
    [lineAddParent, refreshCart, showToast]
  );

  const handleSubRemove = useCallback(
    (parentCode, subCode) => {
      removeSubItem(parentCode, subCode);
      refreshCart();
      const refreshed = readRawCart().find((c) => c.item_code === parentCode);
      if (refreshed) setLineAddParent(refreshed);
      showToast("Sub-item removed", "info");
    },
    [refreshCart, showToast]
  );

  const handleRefreshItems = useCallback(async () => {
    if (refreshing) return;
    const MIN_VISIBLE_MS = 400;
    const startedAt = Date.now();
    setRefreshing(true);
    try {
      await refreshCart();
    } catch (err) {
      console.error("[QuoteCartPage] refresh failed:", err);
      showToast("Could not refresh the cart. Please try again.", "error");
    } finally {
      const remaining = MIN_VISIBLE_MS - (Date.now() - startedAt);
      if (remaining > 0) await new Promise((r) => setTimeout(r, remaining));
      setRefreshing(false);
    }
  }, [refreshing, refreshCart, showToast]);

  const handleDurationChange = useCallback(
    (itemCode, duration) => {
      const rawCart = readRawCart();
      const updatedCart = rawCart.map((item) => {
        if (item.item_code === itemCode) {
          return { ...item, selectedDuration: duration };
        }
        return item;
      });
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedCart));
      refreshCart();
    },
    [refreshCart]
  );

  const handleCertToggle = useCallback(
    (itemCode, selected) => {
      setCertSelected(itemCode, selected);
    },
    [setCertSelected]
  );

  const handleSubCertToggle = useCallback(
    (parentCode, subCode, selected) => {
      setSubCertSelected(parentCode, subCode, selected);
    },
    [setSubCertSelected]
  );

  const {
    subtotal,
    payableCount,
    onRequestCount,
    currency,
    totalVisits,
    totalUnits,
    totalDiscount,
  } = useMemo(() => {
    let nextSubtotal = 0;
    let payable = 0;
    let onRequest = 0;
    let visits = 0;
    let units = 0;
    let discountTotal = 0;

    cart.forEach((it) => {
      const duration = it.selectedDuration || "12 Months";

      // lineTotal already includes the parent and its sub-items.
      const pricing = lineTotal(it, duration);
      nextSubtotal += Number(pricing.total) || 0;
      discountTotal += Number(pricing.discountAmount) || 0;

      const subItems = Array.isArray(it.subItems) ? it.subItems : [];
      [it, ...subItems].forEach((entry) => {
        const individualPricing = lineTotal(
          { ...entry, subItems: [] },
          duration
        );

        if (individualPricing.hasPayable) payable += 1;
        else onRequest += 1;

        if (hasVisitControl(entry)) visits += getScaledVisits(entry, duration);
        if (hasUnitControl(entry)) units += Number(entry.units) || 1;
      });
    });

    return {
      subtotal: nextSubtotal,
      payableCount: payable,
      onRequestCount: onRequest,
      currency: cart[0]?.currency || "INR",
      totalVisits: visits,
      totalUnits: units,
      totalDiscount: discountTotal,
    };
  }, [cart]);

  const openBulkQuote = useCallback(() => {
    setQuoteItems(null);
    setQuoteOpen(true);
  }, []);

  const openItemQuote = useCallback((item) => {
    const flat = [item, ...(item.subItems || [])];
    setQuoteItems(flat);
    setQuoteOpen(true);
  }, []);

  const activeQuoteItems = quoteItems ?? cart;

  const quoteSummary = useMemo(() => {
    let sub = 0;
    let visits = 0;
    let units = 0;
    let discountTotal = 0;

    activeQuoteItems.forEach((it) => {
      const duration = it.selectedDuration || "12 Months";
      if (it.rate && it.rate > 0) {
        const { total, discountAmount } = lineTotal(it, duration);
        sub += total;
        discountTotal += discountAmount;
      }
      if (hasVisitControl(it)) visits += getScaledVisits(it, duration);
      if (hasUnitControl(it)) units += Number(it.units) || 1;
    });

    return {
      subtotal: sub,
      totalVisits: visits,
      totalUnits: units,
      lineCount: activeQuoteItems.length,
      currency: activeQuoteItems[0]?.currency || "INR",
      totalDiscount: discountTotal,
    };
  }, [activeQuoteItems]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((f) => {
      const next = { ...f, [name]: value };
      if (f.sameAsSite) {
        if (name === "address") next.shipping_address = value;
        if (name === "city") next.shipping_city = value;
        if (name === "state") next.shipping_state = value;
        if (name === "pincode") next.shipping_pincode = value;
        if (name === "email") next.shipping_email = value;
        if (name === "phone") next.shipping_mobile = value;
      }
      return next;
    });
  }, []);

  const handleSameAsSiteToggle = useCallback((e) => {
    const checked = e.target.checked;
    setForm((f) => {
      if (!checked) return { ...f, sameAsSite: false };
      return {
        ...f,
        sameAsSite: true,
        shipping_address: f.address,
        shipping_city: f.city,
        shipping_state: f.state,
        shipping_pincode: f.pincode,
        shipping_email: f.email,
        shipping_mobile: f.phone,
      };
    });
  }, []);

  const buildQuoteItems = useCallback((lines, propertyType = "Commercial") => {
    const out = [];
    const allowedCategories = [
      "Residential",
      "Commercial",
      "Industrial",
      "Other",
    ];
    const safeCategory = allowedCategories.includes(propertyType)
      ? propertyType
      : "Commercial";

    lines.forEach((parent) => {
      const parentDuration = parent.selectedDuration || "12 Months";
      const parentDiscount = getDiscountForDuration(parentDuration);

      const pushItem = (it, duration, discount) => {
        const showVisit = hasVisitControl(it);
        const showUnit = hasUnitControl(it);

        const visits = showVisit ? getScaledVisits(it, duration) : 1;
        const units = showUnit ? Number(it.units) || 1 : 1;

        const { subtotal, discountPercentage } = lineTotal(it, duration);

        const item = {
          item_code: it.item_code,
          category: safeCategory,
          service: "AMC Charges",
          amc_type_id:
            it.amc_type_id || it.amc_type_name || it.amc_type || "",
          amc_type: it.amc_type_name || it.amc_type || "",
          amc_sub_type_id: it.amc_sub_type_id || it.amc_sub_type || "",
          amc_sub_type: it.amc_sub_type_name || it.amc_sub_type || "",
          custom_min_amount: Math.trunc(Number(it.custom_min_amount) || 0),
          custom_unit: it.custom_unit || " ",
          qty: units,
          custom_visit: visits,
          rate: Number(it.rate || 0),
          stock_uom: it.stock_uom || it.uom || "Nos",
          duration: duration,
          discount_percentage: discount,

          custom_certification_charge: getCertificationChargeAmount(it),
          certification_included: it.certification_selected !== false,
        };

        if (it.gst_hsn_code) item.gst_hsn_code = it.gst_hsn_code;
        out.push(item);
      };

      pushItem(parent, parentDuration, parentDiscount);
      (parent.subItems || []).forEach((sub) =>
        pushItem(sub, parentDuration, parentDiscount)
      );
    });

    return out;
  }, []);

  // =========================Razorpay checkout flow (commented out for now)=========================
  // const handleSubmit = useCallback(
  //   async (e) => {
  //     e.preventDefault();
  //     if (!activeQuoteItems.length) return;

  //     const confirmResult = await Swal.fire({
  //       icon: "question",
  //       title: "Create quote & proceed to payment?",
  //       html: `
  //         <p style="margin:0 0 0.5rem;color:#4b5563;line-height:1.5;">
  //           We'll create your quotation, then open the secure
  //           <strong>Razorpay</strong> payment window.
  //         </p>
  //         <p style="margin:0;font-size:0.8rem;color:#6b7280;line-height:1.5;">
  //           Once payment is completed, you'll be taken to your quote
  //           confirmation page where you can view and download it.
  //         </p>
  //       `,
  //       showCancelButton: true,
  //       confirmButtonText: "Yes, continue",
  //       cancelButtonText: "Cancel",
  //       confirmButtonColor: "#cd7913",
  //       cancelButtonColor: "#6b7280",
  //       reverseButtons: true,
  //       customClass: SWAL_CLASSES,
  //     });

  //     if (!confirmResult.isConfirmed) return;

  //     Swal.fire({
  //       title: "Creating your quote…",
  //       html: `<p style="margin:0;color:#6b7280;font-size:0.85rem;line-height:1.5;">
  //                Please wait while we prepare your quotation.
  //              </p>`,
  //       allowOutsideClick: false,
  //       allowEscapeKey: false,
  //       showConfirmButton: false,
  //       didOpen: () => {
  //         Swal.showLoading();
  //       },
  //       customClass: SWAL_CLASSES,
  //     });

  //     setSubmitting(true);
  //     try {
  //       const itemsPayload = buildQuoteItems(
  //         activeQuoteItems,
  //         form.property_type
  //       );

  //       const headerDuration =
  //         activeQuoteItems[0]?.selectedDuration ||
  //         form.duration ||
  //         "12 Months";

  //       const headerDiscount = getDiscountForDuration(headerDuration);

  //       const payload = {
  //         customer_name: form.name.trim(),
  //         company_name: form.company_name.trim(),
  //         mobile: form.phone.trim(),
  //         email: form.email.trim(),
  //         service_address: form.address.trim(),
  //         city: form.city.trim(),
  //         state: form.state.trim(),
  //         pincode: form.pincode.trim(),
  //         shipping_address: (form.shipping_address || "").trim(),
  //         shipping_city: (form.shipping_city || "").trim(),
  //         shipping_state: (form.shipping_state || "").trim(),
  //         shipping_pincode: (form.shipping_pincode || "").trim(),
  //         shipping_mobile: (form.shipping_mobile || "").trim(),
  //         shipping_email: (form.shipping_email || "").trim(),
  //         remarks: form.notes.trim(),
  //         property_type: form.property_type,
  //         duration: headerDuration,
  //         discount_percentage: headerDiscount,
  //         price_list: form.price_list,
  //         items: itemsPayload,
  //         share_key: DEFAULT_SHARE_KEY,
  //       };

  //       const res = await fetch(QUOTE_API, {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //           Accept: "application/json",
  //         },
  //         body: JSON.stringify(payload),
  //       });

  //       const raw = await res.text();

  //       if (!res.ok) {
  //         throw new Error(parseFrappeError(raw, res.status));
  //       }

  //       let data = {};
  //       try {
  //         data = raw ? JSON.parse(raw) : {};
  //       } catch {
  //         throw new Error("Server returned non-JSON: " + raw.slice(0, 200));
  //       }

  //       const msg = data?.message || {};

  //       const quotationId =
  //         msg.quotation || msg.name || msg.data?.name || "";

  //       if (!quotationId) {
  //         throw new Error(
  //           "Quotation was created, but its ID was not returned by the API."
  //         );
  //       }

  //       const viewUrl = buildPrintUrl(msg.print_url);
  //       const pdfUrl = buildPrintUrl(msg.print_url, { download: true });

  //       const quoteInfo = {
  //         number: quotationId,
  //         pdfUrl,
  //         viewUrl,
  //         grandTotal: msg.grand_total,
  //         currency: msg.currency || "INR",
  //         customer: msg.customer || form.name.trim(),
  //         duration: msg.duration,
  //         priceList: msg.price_list,
  //         shareKey: msg.share_key,
  //       };

  //       const soResult = await createSalesOrderFromQuotation(quotationId);

  //       if (!soResult.ok) {
  //         console.error(
  //           "[QuoteCartPage] Sales Order creation failed:",
  //           soResult.error
  //         );
  //         quoteInfo.paymentStatus = "Failed";

  //         await Swal.fire({
  //           icon: "warning",
  //           title: "Quote saved, but payment setup failed",
  //           html: `
  //             <p style="margin:0 0 0.5rem;color:#4b5563;line-height:1.5;">
  //               Your quotation <strong>${quotationId}</strong> was created
  //               successfully, but we couldn't set up the payment.
  //             </p>
  //             <p style="margin:0;font-size:0.8rem;color:#6b7280;line-height:1.5;">
  //               ${soResult.error || "Please try again later from the quote page."}
  //             </p>
  //           `,
  //           confirmButtonText: "OK",
  //           confirmButtonColor: "#cd7913",
  //           customClass: SWAL_CLASSES,
  //         });
  //       } else {
  //         quoteInfo.salesOrder = soResult.name;
  //         quoteInfo.paymentRequest = soResult.paymentRequest;
  //         quoteInfo.paymentToken = soResult.paymentToken;

  //         if (soResult.paymentToken) {
  //           Swal.close();

  //           const paymentResult = await openRazorpayCheckout({
  //             paymentToken: soResult.paymentToken,
  //             paymentRequest: soResult.paymentRequest,
  //           });

  //           if (paymentResult.ok) {
  //             quoteInfo.paymentStatus = "Paid";
  //             quoteInfo.razorpayPaymentId = paymentResult.razorpay_payment_id;
  //             quoteInfo.razorpayOrderId = paymentResult.razorpay_order_id;
  //             quoteInfo.razorpaySignature = paymentResult.razorpay_signature;
  //           } else {
  //             console.warn(
  //               "[QuoteCartPage] Payment not completed:",
  //               paymentResult.error
  //             );
  //             quoteInfo.paymentStatus = "Pending";

  //             await Swal.fire({
  //               icon: "warning",
  //               title: "Payment not completed",
  //               html: `
  //                 <p style="margin:0 0 0.5rem;color:#4b5563;line-height:1.5;">
  //                   ${paymentResult.error || "The payment was cancelled or failed."}
  //                 </p>
  //                 <p style="margin:0;font-size:0.8rem;color:#6b7280;line-height:1.5;">
  //                   Your quotation <strong>${quotationId}</strong> has been
  //                   saved — you can retry payment later.
  //                 </p>
  //               `,
  //               confirmButtonText: "OK",
  //               confirmButtonColor: "#cd7913",
  //               customClass: SWAL_CLASSES,
  //             });
  //           }
  //         } else {
  //           console.error(
  //             "[QuoteCartPage] Sales Order created but no payment token:",
  //             soResult.raw
  //           );
  //           quoteInfo.paymentStatus = "Pending";

  //           await Swal.fire({
  //             icon: "info",
  //             title: "Quote created — payment link missing",
  //             html: `
  //               <p style="margin:0 0 0.5rem;color:#4b5563;line-height:1.5;">
  //                 Your quotation <strong>${quotationId}</strong> was created
  //                 successfully, but the payment link wasn't returned.
  //               </p>
  //               <p style="margin:0;font-size:0.8rem;color:#6b7280;line-height:1.5;">
  //                 Please contact support or retry payment from the quote page.
  //               </p>
  //             `,
  //             confirmButtonText: "OK",
  //             confirmButtonColor: "#cd7913",
  //             customClass: SWAL_CLASSES,
  //           });
  //         }
  //       }

  //       setCreatedQuote(quoteInfo);

  //       if (quoteItems === null) {
  //         setSubmitted(true);
  //         clearItems();
  //       } else {
  //         removeItem(quoteItems[0].item_code);
  //         showToast("Quote requested for this item");
  //       }
  //       setQuoteOpen(false);

  //       await showQuoteSuccessAlert(quoteInfo);
  //     } catch (err) {
  //       console.error("[QuoteCartPage] quote submit failed:", err);
  //       Swal.fire({
  //         icon: "error",
  //         title: "Something went wrong",
  //         html: `
  //           <p style="margin:0;color:#4b5563;line-height:1.5;">
  //             ${err.message || "Please try again."}
  //           </p>
  //         `,
  //         confirmButtonColor: "#cd7913",
  //         customClass: SWAL_CLASSES,
  //       });
  //     } finally {
  //       setSubmitting(false);
  //       if (Swal.isVisible() && Swal.getConfirmButton() === null) {
  //         Swal.close();
  //       }
  //     }
  //   },
  //   [
  //     activeQuoteItems,
  //     buildQuoteItems,
  //     form,
  //     quoteItems,
  //     clearItems,
  //     removeItem,
  //     showToast,
  //   ]
  // );






  // =========================Bank transfer flow (new)=========================
// =========================
// Bank transfer flow
// =========================

const handleSubmit = useCallback(
  async (e) => {
    e.preventDefault();

    if (!activeQuoteItems.length) return;

    // ==========================================
    // GET ACCESS TOKEN FROM SESSION STORAGE
    // ==========================================

    const accessToken = sessionStorage.getItem("access_token");

    if (!accessToken) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to create a quotation.",
        confirmButtonColor: "#cd7913",
        customClass: SWAL_CLASSES,
      });

      return;
    }

    setSubmitting(true);

    try {
      const itemsPayload = buildQuoteItems(
        activeQuoteItems,
        form.property_type
      );

      const headerDuration =
        activeQuoteItems[0]?.selectedDuration ||
        form.duration ||
        "12 Months";

      const headerDiscount =
        getDiscountForDuration(headerDuration);

      const payload = {
        customer_name: form.name.trim(),
        company_name: form.company_name.trim(),
        mobile: form.phone.trim(),
        email: form.email.trim(),
        service_address: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        pincode: form.pincode.trim(),

        shipping_address: (
          form.shipping_address || ""
        ).trim(),

        shipping_city: (
          form.shipping_city || ""
        ).trim(),

        shipping_state: (
          form.shipping_state || ""
        ).trim(),

        shipping_pincode: (
          form.shipping_pincode || ""
        ).trim(),

        shipping_mobile: (
          form.shipping_mobile || ""
        ).trim(),

        shipping_email: (
          form.shipping_email || ""
        ).trim(),

        remarks: form.notes.trim(),
        property_type: form.property_type,
        duration: headerDuration,
        discount_percentage: headerDiscount,
        price_list: form.price_list,
        items: itemsPayload,
        share_key: DEFAULT_SHARE_KEY,
      };

      // ==========================================
      // CREATE QUOTATION WITH USER ACCESS TOKEN
      // ==========================================

      const res = await fetch(QUOTE_API, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",

          // User access token from session
          Authorization: `Bearer ${accessToken}`,
        },

        body: JSON.stringify(payload),
      });

      const raw = await res.text();

      // ==========================================
      // HANDLE INVALID OR EXPIRED TOKEN
      // ==========================================

      if (res.status === 401) {
        throw new Error(
          "Your session has expired or is invalid. Please login again."
        );
      }

      if (!res.ok) {
        throw new Error(
          parseFrappeError(raw, res.status)
        );
      }

      let data = {};

      try {
        data = raw ? JSON.parse(raw) : {};
      } catch {
        throw new Error(
          "Server returned non-JSON: " +
            raw.slice(0, 200)
        );
      }

      const msg = data?.message || {};

      const quotationId =
        msg.quotation ||
        msg.name ||
        msg.data?.name ||
        "";

      if (!quotationId) {
        throw new Error(
          "Quotation was created, but its ID was not returned by the API."
        );
      }

      const viewUrl = buildPrintUrl(msg.print_url);

      const pdfUrl = buildPrintUrl(msg.print_url, {
        download: true,
      });

      const quoteInfo = {
        number: quotationId,
        pdfUrl,
        viewUrl,
        grandTotal: msg.grand_total,
        currency: msg.currency || "INR",
        customer: msg.customer || form.name.trim(),
        duration: msg.duration,
        priceList: msg.price_list,
        shareKey: msg.share_key,
      };

      // ==========================================
      // CREATE SALES ORDER FROM QUOTATION
      // ==========================================

      const soResult =
        await createSalesOrderFromQuotation(
          quotationId
        );

      if (!soResult.ok) {
        console.error(
          "[QuoteCartPage] Sales Order creation failed:",
          soResult.error
        );

        quoteInfo.paymentStatus = "Pending";
      } else {
        quoteInfo.salesOrder = soResult.name;
        quoteInfo.paymentRequest =
          soResult.paymentRequest;
        quoteInfo.paymentToken =
          soResult.paymentToken;
        quoteInfo.paymentStatus = "Pending";
      }

      // ==========================================
      // BANK ACCOUNT PAYMENT MODAL
      // ==========================================

      setBankPaymentDetails({
        number: quotationId,
        salesOrder: soResult.ok
          ? soResult.name
          : null,

        grandTotal: msg.grand_total,
        currency: msg.currency || "INR",
        customerName: form.name.trim(),
        companyName: form.company_name.trim(),
        mobile: form.phone.trim(),
        email: form.email.trim(),
        duration: msg.duration || form.duration,
        pdfUrl,
        paymentStatus: "Pending",
      });

      setBankPaymentOpen(true);
      setCreatedQuote(quoteInfo);

      // ==========================================
      // UPDATE CART
      // ==========================================

      if (quoteItems === null) {
        setSubmitted(true);
        clearItems();
      } else {
        removeItem(quoteItems[0].item_code);
        showToast("Quote requested for this item");
      }

      setQuoteOpen(false);

    } catch (err) {
      console.error(
        "[QuoteCartPage] quote submit failed:",
        err
      );

      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: err.message || "Please try again.",
        confirmButtonColor: "#cd7913",
        customClass: SWAL_CLASSES,
      });

    } finally {
      setSubmitting(false);

      if (
        Swal.isVisible() &&
        Swal.getConfirmButton() === null
      ) {
        Swal.close();
      }
    }
  },
  [
    activeQuoteItems,
    buildQuoteItems,
    form,
    quoteItems,
    clearItems,
    removeItem,
    showToast,
  ]
);



  // The successful submission already removed the quoted services.
  // Only reset the checkout UI here. Other cart items must survive.
  const returnToCart = useCallback((openCatalogue = false) => {
    setSubmitted(false);
    setCreatedQuote(null);
    setQuoteItems(null);
    setQuoteOpen(false);
    setBankPaymentOpen(false);
    setBankPaymentDetails(null);
    setLineAddOpen(false);
    setLineAddParent(null);
    setSearch("");
    setActiveTypes([]);
    setAddOpen(openCatalogue);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const catalogTypes = useMemo(() => {
    const map = new Map();
    catalog.forEach((it) => {
      const key = (it.amc_type_name || it.amc_type || "Other").trim();
      map.set(key, (map.get(key) || 0) + 1);
    });
    return [
      { key: "all", label: "All", count: catalog.length },
      ...Array.from(map.entries()).map(([key, count]) => ({
        key,
        label: key,
        count,
      })),
    ];
  }, [catalog]);

  const filteredCatalog = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalog.filter((it) => {
      const typeKey = (it.amc_type_name || it.amc_type || "Other").trim();
      if (activeTypes.length > 0 && !activeTypes.includes(typeKey))
        return false;
      if (!q) return true;
      return (
        (it.item_name || "").toLowerCase().includes(q) ||
        (it.item_code || "").toLowerCase().includes(q) ||
        (it.amc_type_name || it.amc_type || "").toLowerCase().includes(q) ||
        (it.amc_sub_type_name || "").toLowerCase().includes(q)
      );
    });
  }, [catalog, search, activeTypes]);

  const inCart = useCallback(
    (itemCode) => cart.some((c) => c.item_code === itemCode),
    [cart]
  );

  const isSubInParent = useCallback(
    (parentCode, subCode) => {
      const parent = cart.find((c) => c.item_code === parentCode);
      if (!parent?.subItems) return false;
      return parent.subItems.some((s) => s.item_code === subCode);
    },
    [cart]
  );

  // ────────────────────────────────────────────────────────────
  // AUTH GATE — block render until auth check resolves
  // ────────────────────────────────────────────────────────────
  if (!authChecked || !authed || !ready) {
    const redirect = authChecked && !authed;
    return (
      <main className={styles.commerceCart}>
        <div className={styles.ecWait} role="status">
          <h1>My quote cart</h1>
          <p>{redirect ? "Opening sign in…" : delayed ? "Your cart is taking longer than expected." : "Loading your services…"}</p>
          {redirect ? <a href="/login?redirect=%2Fquote-cart">Continue to sign in</a> :
            delayed && <button type="button" className={styles.ecPrimaryButton}
              onClick={() => window.location.reload()}>Reload cart</button>}
        </div>
      </main>
    );
  }

  const shippingLocked = form.sameAsSite;

  return (
    <>
      {/* <AMCNavbar /> */}
      <main className={`${styles.cartPage} ${styles.commerceCart}`}>
        {!submitted && (
          <CartHero
            styles={styles}
            cartLength={cart.length}
            onAddItems={() => setAddOpen(true)}
            onRefreshItems={handleRefreshItems}
            refreshing={refreshing}
          />
        )}

        {submitted && (
          <QuoteSuccess
            styles={styles}
            createdQuote={createdQuote}
            onBackToCart={() => returnToCart(false)}
            onAddServices={() => returnToCart(true)}
          />
        )}

        {!submitted && cart.length === 0 && (
          <EmptyCart styles={styles} onAddItems={() => setAddOpen(true)} refreshing={refreshing} />
        )}

        {!submitted && cart.length > 0 && (
          <section className={styles.cartSection} id="checkout">
            <div className={styles.cartGrid}>
              <section className={styles.ecCartPanel} aria-label="Selected services">
                <header className={styles.ecPanelHead}>
                  <div>
                    <h2>Selected services <span>{cart.length}</span></h2>
                    {refreshing && <p role="status">Refreshing cart…</p>}
                  </div>
                  <button type="button" className={styles.ecClear}
                    onClick={handleClear} disabled={refreshing}>Clear cart</button>
                </header>

                <ul className={`${styles.cartList} ${refreshing ? styles["cartList--refreshing"] : ""}`} aria-busy={refreshing}>
                  {cart.map((it) => (
                    <CartItem
                      key={it.item_code}
                      styles={styles}
                      item={it}
                      image={getCartImage(it)}
                      onVisitsChange={setVisits}
                      onUnitsChange={setUnits}
                      onSubVisitsChange={setSubVisits}
                      onSubUnitsChange={setSubUnits}
                      onDurationChange={handleDurationChange}
                      onRemove={handleRemove}
                      onRemoveSub={handleSubRemove}
                      onQuote={openItemQuote}
                      onAddMore={(parent) => {
                        setLineAddParent(parent);
                        setLineAddOpen(true);
                      }}
                      onCertToggle={handleCertToggle}
                      onSubCertToggle={handleSubCertToggle}
                    />
                  ))}
                </ul>
              </section>

              <CartSummary
                styles={styles}
                cart={cart}
                cartLength={cart.length}
                subtotal={subtotal}
                currency={currency}
                payableCount={payableCount}
                onRequestCount={onRequestCount}
                totalVisits={totalVisits}
                totalUnits={totalUnits}
                totalDiscount={totalDiscount}
                onRequestQuote={openBulkQuote}
                refreshing={refreshing}
              />
            </div>
            {!addOpen && !lineAddOpen && !quoteOpen && !bankPaymentOpen && (
              <div className={styles.ecMobileCheckout}>
                <div>
                  <span>Estimated total</span>
                  <strong>{payableCount ? inr(subtotal, currency) : "On request"}</strong>
                </div>
                <button type="button" className={styles.ecPrimaryButton}
                  onClick={openBulkQuote} disabled={refreshing}>Generate quotation</button>
              </div>
            )}
          </section>
        )}

        {addOpen && (
          <AddItemsModal
            styles={styles}
            search={search}
            setSearch={setSearch}
            catalogTypes={catalogTypes}
            activeTypes={activeTypes}
            setActiveTypes={setActiveTypes}
            catalogLoading={catalogLoading}
            catalogError={catalogError}
            filteredCatalog={filteredCatalog}
            onAdd={handleAddFromCatalog}
            onRemove={(it) => handleRemove(it.item_code)}
            isAdded={inCart}
            retry={() => setCatalog([])}
            cart={cart}
            onClearAll={handleClear}
            onClose={() => setAddOpen(false)}
          />
        )}

        {lineAddOpen && lineAddParent && (
          <LineAddModal
            styles={styles}
            parent={lineAddParent}
            search={search}
            setSearch={setSearch}
            catalogTypes={catalogTypes}
            activeTypes={activeTypes}
            setActiveTypes={setActiveTypes}
            catalogLoading={catalogLoading}
            catalogError={catalogError}
            filteredCatalog={filteredCatalog}
            onAdd={handleAddSubItem}
            onRemove={(it) =>
              handleSubRemove(lineAddParent.item_code, it.item_code)
            }
            isAdded={(code) =>
              isSubInParent(lineAddParent.item_code, code)
            }
            retry={() => setCatalog([])}
            onClose={() => setLineAddOpen(false)}
          />
        )}

        {quoteOpen && (
          <QuoteModal
            styles={styles}
            isBulk={quoteItems === null}
            activeQuoteItems={activeQuoteItems}
            quoteSummary={quoteSummary}
            form={form}
            shippingLocked={shippingLocked}
            submitting={submitting}
            onChange={handleChange}
            onSameAsSiteToggle={handleSameAsSiteToggle}
            onSubmit={handleSubmit}
            onClose={() => !submitting && setQuoteOpen(false)}
          />
        )}
        {bankPaymentOpen && (
          <BankAccountPaymentModal
            isOpen={bankPaymentOpen}
            onClose={() => setBankPaymentOpen(false)}
            createdQuote={bankPaymentDetails}
          />
        )}
      </main>
    </>
  );
}