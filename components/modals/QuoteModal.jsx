// components/modals/QuoteModal.jsx
"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight, Check, X, UserRound, MapPin, Truck, ReceiptText,
  Building2, House, Factory, Landmark, Pencil, ClipboardList
} from "lucide-react";
import Swal from "sweetalert2";
import styles from "./QuoteModal.module.scss";
import { inr, prettyName } from "../../lib/format";
import { hasVisitControl, hasUnitControl } from "../../lib/visibility";
import {
  computeItemAmount,
  lineTotal,
  getDiscountForDuration,
  durationValueToMonths,
} from "../../lib/calculations"; // ✅ FIX: import helpers for duration + discount

const PROPERTY_TYPES = [
  ["Commercial", Building2], ["Residential", House],
  ["Industrial", Factory], ["Institutional", Landmark],
];

const QUOTE_FORM_ID = "quote-form";
const GUARD_COALESCE_MS = 400;
const FIRST_EDITABLE_FIELD_NAME = "name";



/* ------------------------------------------------------------------ *
 * Pincode → City/State lookup (India Post public API, no key needed)
 * ------------------------------------------------------------------ */
const PIN_API = "https://api.postalpincode.in/pincode/";

async function fetchPincodeDetails(pincode) {
  if (!/^[1-9][0-9]{5}$/.test(String(pincode || "").trim())) {
    return { ok: false, reason: "invalid" };
  }
  try {
    const res = await fetch(`${PIN_API}${pincode}`);
    if (!res.ok) return { ok: false, reason: "network" };
    const data = await res.json();
    const first = Array.isArray(data) ? data[0] : null;
    if (!first || first.Status !== "Success" || !first.PostOffice?.length) {
      return { ok: false, reason: "notfound" };
    }
    const po = first.PostOffice[0];
    return {
      ok: true,
      city: po.District || po.Block || po.Name || "",
      state: po.State || "",
      country: po.Country || "India",
    };
  } catch {
    return { ok: false, reason: "network" };
  }
}

// Search postal offices by locality, without sending the full street address.
function LocalityLookup({ onSelect, disabled }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("");
  const selected = useRef("");
  useEffect(() => {
    const term = query.trim();
    setResults([]);
    setStatus("");
    if (disabled || term.length < 3 || selected.current === term) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus("Searching postal areas…");
      try {
        const apiBase = (process.env.NEXT_PUBLIC_BACKEND_URL || "")
          .trim().replace(/\/+$/, "");
        if (!apiBase) throw new Error("Backend API URL is not configured");
        const apiUrl = `${apiBase}/postal-locality?q=${encodeURIComponent(term)}`;
        const response = await fetch(apiUrl, {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: controller.signal,
        });
        const contentType = response.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) {
          throw new Error(`Incorrect API endpoint (${response.status}). Expected JSON`);
        }
        const data = await response.json();
        if (!response.ok || data?.success === false) {
          throw new Error(data?.message || `Lookup failed (${response.status})`);
        }
        const rows = (Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : []).map((row) => ({
          ...row,
          pin: String(row.pin || row.pincode || ""),
        }));
        if (controller.signal.aborted) return;
        setResults(rows);
        setStatus(rows.length ? "Select your exact postal area" : "No matching postal area. Enter PIN manually.");
      } catch (error) {
        if (!controller.signal.aborted) setStatus(`${error.message || "Lookup unavailable"}. Enter PIN manually.`);
      }
    }, 450);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [query, disabled]);
  const choose = (row) => {
    selected.current = row.name;
    setQuery(row.name);
    setResults([]);
    setStatus("");
    onSelect(row);
  };
  return (
    <div className={styles.locality}>
      <label>
        <span>Area or locality (optional)</span>
        <input type="search" value={query} disabled={disabled}
          placeholder="e.g. Khar, Bandra West, Airoli"
          autoComplete="off" onChange={(e) => { selected.current = ""; setQuery(e.target.value); }} />
      </label>
      <small className={styles.localityStatus} role="status">{status}</small>
      <small className={styles.localityAttribution}>Powered by <a href="https://www.geoapify.com/" target="_blank" rel="noopener noreferrer">Geoapify</a> | © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a></small>
      {results.length > 0 && !disabled && (
        <div className={styles.localityResults}>
          {results.map((row) => (
            <button type="button" key={`${row.name}-${row.pin}-${row.city}`}
              onClick={() => choose(row)} className={styles.localityResult}>
              {row.name} — {row.pin || "PIN unavailable"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Number to Words (Indian System)
 * ------------------------------------------------------------------ */
function numberToWords(num) {
  if (!num || num === 0) return "Zero";
  const a = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen",
  ];
  const b = [
    "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy",
    "Eighty", "Ninety",
  ];

  const inWords = (n) => {
    if (n < 20) return a[n];
    if (n < 100)
      return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
    if (n < 1000)
      return (
        a[Math.floor(n / 100)] +
        " Hundred" +
        (n % 100 ? " " + inWords(n % 100) : "")
      );
    return "";
  };

  let result = "";

  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const hundred = Math.floor((num % 1000) / 100);

  if (crore) result += inWords(crore) + " Crore ";
  if (lakh) result += inWords(lakh) + " Lakh ";
  if (thousand) result += inWords(thousand) + " Thousand ";
  if (hundred) result += inWords(hundred) + " Hundred ";
  if (num % 100) result += inWords(num % 100);

  return result.trim();
}

/* ------------------------------------------------------------------ *
 * Live-value resolvers — read directly from the item service list.
 * ------------------------------------------------------------------ */

function pickNumber(candidates, fallback) {
  for (const c of candidates) {
    const n = Number(c);
    if (Number.isFinite(n) && n > 0) return n;
  }
  return fallback;
}

function resolveAreaQty(item) {
  return pickNumber([item?.units, item?.custom_units], 1);
}

function resolveVisits(item) {
  return pickNumber([item?.visits, item?.custom_visit], 1);
}

function resolveUnits(item) {
  return pickNumber([item?.units, item?.custom_units], 1);
}

function resolveRate(item) {
  return Number(item?.rate) || 0;
}

function resolveUom(item) {
  return item?.price_uom || item?.uom || item?.stock_uom || "Nos";
}

/**
 * ✅ NEW: Effective duration for a row.
 * Sub-items inherit the parent's selected duration.
 */
function resolveDuration(item, parentDuration = null) {
  return (
    item?.selectedDuration ||
    parentDuration ||
    "12 Months"
  );
}

export default function QuoteModal({
  isBulk,
  activeQuoteItems,
  quoteSummary,
  form,
  shippingLocked,
  submitting,
  onChange,
  onSameAsSiteToggle,
  onSubmit,
  onClose,
}) {
  const [isViewMode, setIsViewMode] = useState(false);
  const [portalReady, setPortalReady] = useState(false);

  // Next.js: wait until the client DOM exists before creating the portal.
  useEffect(() => {
    setPortalReady(true);
  }, []);


  // Pincode auto-fetch state
const [pinLookup, setPinLookup] = useState({
  billing: { loading: false, error: "" },
  shipping: { loading: false, error: "" },
});

// Track manual edits so auto-fill never clobbers user-typed values
const manualCityStateRef = useRef({
  billing: { city: false, state: false },
  shipping: { city: false, state: false },
});

// Track last pincode we successfully resolved (prevents re-fetch loop)
const lastPinRef = useRef({ billing: "", shipping: "" });

  const panelRef = useRef(null);
  const bodyRef = useRef(null);
  const previouslyFocusedRef = useRef(null);
  const swalOpenRef = useRef(false);
  const lastGuardAtRef = useRef(0);
  const shouldFocusFullNameRef = useRef(false);
  const raf2Ref = useRef(0);

  const titleId = useId();





  /* ------------------------------------------------------------------ *
 * 4b. Auto-fetch City/State from Pincode (billing + shipping)
 * ------------------------------------------------------------------ */
useEffect(() => {
  if (isViewMode) return;
  if (!onChange) return;

  let cancelled = false;
  const run = async (which, pincode, prefix) => {
    if (which === "shipping" && shippingLocked) return;
    const pin = String(pincode || "").trim();

    // Reset if not a valid 6-digit pin
    if (!/^[1-9][0-9]{5}$/.test(pin)) {
      setPinLookup((s) => ({ ...s, [which]: { loading: false, error: "" } }));
      lastPinRef.current[which] = "";
      return;
    }

    // Already resolved this exact pincode — skip
    if (lastPinRef.current[which] === pin) return;

    setPinLookup((s) => ({ ...s, [which]: { loading: true, error: "" } }));

    const result = await fetchPincodeDetails(pin);
    if (cancelled || lastPinRef.current[which] === pin) return;

    if (!result.ok) {
      setPinLookup((s) => ({
        ...s,
        [which]: {
          loading: false,
          error:
            result.reason === "notfound"
              ? "Pincode not found"
              : "Could not fetch details",
        },
      }));
      lastPinRef.current[which] = "";
      return;
    }

    lastPinRef.current[which] = pin;
    setPinLookup((s) => ({ ...s, [which]: { loading: false, error: "" } }));

    // Only fill fields the user hasn't manually overridden
    const manual = manualCityStateRef.current[which];
    const patch = {};
    if (!manual.city && result.city) {
      patch[`${prefix}city`] = result.city;
    }
    if (!manual.state && result.state) {
      patch[`${prefix}state`] = result.state;
    }

   // Apply city and state individually through the parent onChange handler
if (!manual.city && result.city) {
  onChange({
    target: {
      name: `${prefix}city`,
      value: result.city,
    },
  });
}

if (!manual.state && result.state) {
  onChange({
    target: {
      name: `${prefix}state`,
      value: result.state,
    },
  });
}
  };

  const t = window.setTimeout(() => {
    run("billing", form.pincode, "");
    run("shipping", form.shipping_pincode, "shipping_");
  }, 500); // debounce

  return () => { cancelled = true; window.clearTimeout(t); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [form.pincode, form.shipping_pincode, isViewMode, shippingLocked]);

  /* ------------------------------------------------------------------ *
   * 1. Focus management + body scroll lock
   * ------------------------------------------------------------------ */
  useEffect(() => {
    if (!portalReady) return;
    previouslyFocusedRef.current =
      typeof document !== "undefined" ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t = window.setTimeout(() => {
      panelRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;

      const el = previouslyFocusedRef.current;
      if (el && typeof el.focus === "function") el.focus();
    };
  }, [portalReady]);

  /* ------------------------------------------------------------------ *
   * 2. Escape key handling
   * ------------------------------------------------------------------ */
  useEffect(() => {
    if (!portalReady) return;
    const onKeyDown = (e) => {
      if (e.key === "Tab" && !swalOpenRef.current && !Swal.isVisible?.()) {
        const focusable = Array.from(panelRef.current?.querySelectorAll(
          'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]'
        ) || []).filter((el) => el.getClientRects().length > 0 && el.tabIndex >= 0);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (first && last) {
          const active = document.activeElement;
          if (!panelRef.current?.contains(active) || active === panelRef.current ||
            (e.shiftKey && active === first) || (!e.shiftKey && active === last)) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
          }
        }
        return;
      }
      if (e.key !== "Escape") return;
      // Let SweetAlert handle its own Escape without closing the parent cart modal.
      if (swalOpenRef.current || Swal.isVisible?.()) return;
      e.stopImmediatePropagation();
      if (submitting) return;
      e.preventDefault();

      if (isViewMode) {
        shouldFocusFullNameRef.current = true;
        setIsViewMode(false);
      } else {
        onClose?.();
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [portalReady, isViewMode, submitting, onClose]);

  /* ------------------------------------------------------------------ *
   * 3. Scroll the modal panel back to the top.
   * ------------------------------------------------------------------ */
  const scrollPanelToTop = useCallback(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const behavior = prefersReducedMotion ? "auto" : "smooth";

    // The header/footer are fixed within the modal; only its content scrolls.
    const scroller = bodyRef.current || panel;

    try {
      scroller.scrollTo({ top: 0, behavior });
    } catch {
      scroller.scrollTop = 0;
    }
  }, []);

  /* ------------------------------------------------------------------ *
   * 4. Post-commit effect: focus Full name when returning to edit mode.
   * ------------------------------------------------------------------ */
  useEffect(() => {
    if (isViewMode) return;
    if (!shouldFocusFullNameRef.current) return;

    shouldFocusFullNameRef.current = false;

    const panel = panelRef.current;
    if (!panel) return;

    const formEl =
      panel.querySelector(`#${QUOTE_FORM_ID}`) ||
      panel.querySelector("form");
    if (!formEl) return;

    const field = formEl.querySelector(
      `[name="${FIRST_EDITABLE_FIELD_NAME}"]`
    );
    if (!field || typeof field.focus !== "function") return;

    const raf1 = window.requestAnimationFrame(() => {
      const raf2 = window.requestAnimationFrame(() => {
        scrollPanelToTop();

        try {
          field.focus({ preventScroll: true });

          if (
            typeof field.select === "function" &&
            field.tagName === "INPUT" &&
            field.type !== "checkbox" &&
            field.type !== "radio"
          ) {
            field.select();
          }
        } catch {
          try {
            field.focus();
          } catch {
            /* noop */
          }
        }

        window.requestAnimationFrame(() => {
          scrollPanelToTop();
        });
      });

      raf2Ref.current = raf2;
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2Ref.current) {
        window.cancelAnimationFrame(raf2Ref.current);
        raf2Ref.current = 0;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isViewMode]);

  /* ------------------------------------------------------------------ *
   * 5. Guard: intercept any edit attempt while in view mode.
   * ------------------------------------------------------------------ */
  const guardViewMode = useCallback(
    (e) => {
      if (!isViewMode) return false;

      const now = Date.now();
      if (now - lastGuardAtRef.current < GUARD_COALESCE_MS) return true;
      lastGuardAtRef.current = now;

      if (swalOpenRef.current) return true;
      swalOpenRef.current = true;

      Swal.fire({
        title: "Enable Edit Details mode?",
        text: "You are currently viewing the preview. Switch back to edit mode to make changes?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Yes, enable editing",
        cancelButtonText: "Stay in preview",
        reverseButtons: true,
        focusCancel: true,
        allowOutsideClick: false,
        allowEscapeKey: true,
        returnFocus: false,
        customClass: {
          container: "quote-modal-swal",
          confirmButton: "quote-confirm-btn",
        },
      })
        .then((result) => {
          if (!result.isConfirmed) return;

          if (typeof document !== "undefined") {
            const active = document.activeElement;
            if (active && typeof active.blur === "function") {
              try {
                active.blur();
              } catch {
                /* noop */
              }
            }
          }

          shouldFocusFullNameRef.current = true;
          setIsViewMode(false);
        })
        .finally(() => {
          swalOpenRef.current = false;
        });

      return true;
    },
    [isViewMode]
  );

  /* ------------------------------------------------------------------ *
   * 6. Form change handlers
   * ------------------------------------------------------------------ */
  // const handleChange = useCallback(
  //   (e) => {
  //     if (guardViewMode(e)) return;
  //     onChange?.(e);
  //   },
  //   [guardViewMode, onChange]
  // );


  const handleChange = useCallback(
  (e) => {
    if (guardViewMode(e)) return;

    const name = e?.target?.name;
    if (name === "city") manualCityStateRef.current.billing.city = true;
    if (name === "state") manualCityStateRef.current.billing.state = true;
    if (name === "shipping_city") manualCityStateRef.current.shipping.city = true;
    if (name === "shipping_state") manualCityStateRef.current.shipping.state = true;

    onChange?.(e);
  },
  [guardViewMode, onChange]
);

  const applyLocality = (which, row) => {
    if (isViewMode || (which === "shipping" && shippingLocked)) return;
    const prefix = which === "shipping" ? "shipping_" : "";
    lastPinRef.current[which] = row.pin;
    manualCityStateRef.current[which] = { city: false, state: false };
    for (const [field, value] of Object.entries({ pincode: row.pin, city: row.city, state: row.state })) {
      onChange?.({ target: { name: `${prefix}${field}`, value } });
    }
    setPinLookup((old) => ({ ...old, [which]: { loading: false, error: "" } }));
  };

  const handleSameAsSiteToggle = useCallback(
    (e) => {
      if (guardViewMode(e)) return;
      onSameAsSiteToggle?.(e);
    },
    [guardViewMode, onSameAsSiteToggle]
  );

  /* ------------------------------------------------------------------ *
   * 7. Submit logic
   * ------------------------------------------------------------------ */
  const handleFormSubmit = useCallback(
    (e) => {
      e.preventDefault();

      const submitter =
        e.nativeEvent?.submitter ||
        (typeof document !== "undefined" ? document.activeElement : null);

      const intent =
        submitter?.dataset?.intent ||
        submitter?.getAttribute?.("data-intent");

      if (intent === "preview") {
        setIsViewMode(true);
        scrollPanelToTop();
        return;
      }

      if (intent === "submit") {
        if (!isViewMode) return;
        onSubmit?.(e);
      }
    },
    [isViewMode, onSubmit, scrollPanelToTop]
  );

  /* ------------------------------------------------------------------ *
   * 8. Return to edit mode via the Edit Details button.
   * ------------------------------------------------------------------ */
  const handleEditDetails = useCallback((e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();

    shouldFocusFullNameRef.current = true;
    setIsViewMode(false);
  }, []);

  /* ------------------------------------------------------------------ *
   * 9. ✅ FIXED: preview rows use the item's selected duration.
   * ------------------------------------------------------------------ */
  const previewRows = useMemo(() => {
    return activeQuoteItems.map((it, idx) => {
      const showVisit = hasVisitControl(it);
      const showUnit = hasUnitControl(it);

      const liveUnits = resolveAreaQty(it);
      const liveVisits = resolveVisits(it);

      const parts = [];
      if (showUnit) {
        parts.push(`${liveUnits} unit${liveUnits > 1 ? "s" : ""}`);
      }
      if (showVisit) {
        parts.push(`${liveVisits} visit${liveVisits > 1 ? "s" : ""}`);
      }
      parts.push(resolveUom(it));
      if (it.amc_sub_type_name) parts.push(it.amc_sub_type_name);

      // ✅ FIX: pass the item's selected duration so discounts & multipliers
      // are computed against the correct term (matches the cart line).
      const duration = resolveDuration(it);
      const { total, hasPayable } = lineTotal(it, duration);

      // Optional: show the discount % badge alongside the amount
      const discountPct = getDiscountForDuration(duration);

      return {
        key: `${it.item_code || it.item_name || "item"}-${idx}`,
        title: prettyName(it.item_name || it.item_code || ""),
        subtitle: parts.join(" · "),
        thumb: (it.item_name || it.item_code || "IT")
          .slice(0, 2)
          .toUpperCase(),
        amount: hasPayable ? inr(total, it.currency) : "On request",
        hasPayable,
        discountPct,
        duration,
      };
    });
  }, [activeQuoteItems]);

  /* ------------------------------------------------------------------ *
   * 10. ✅ FIXED: Quotation Preview Data
   *
   *   - Amount per row = lineTotal(item, item.selectedDuration).total
   *     which is exactly what the cart's LINE TOTAL renders.
   *   - Sub-items inherit the parent's duration via resolveDuration.
   * ------------------------------------------------------------------ */
  const quotationData = useMemo(() => {
    let subtotal = 0;

    const items = activeQuoteItems.map((item, idx) => {
      const areaQty = resolveAreaQty(item);
      const visit = resolveVisits(item);
      const rate = resolveRate(item);

      // ✅ FIX: use the item's own selected duration (sub-items fall back
      // to "12 Months" but you can pass a parent duration here if needed).
      const duration = resolveDuration(item);

      // ✅ FIX: lineTotal now receives the duration, so multiplier and
      // discount match the cart exactly.
      const { total, hasPayable } = lineTotal(item, duration);
      const amount = hasPayable ? total : 0;
      subtotal += amount;

      const serviceName = item.item_name || item.item_code || "";

      return {
        sr: idx + 1,
        description: serviceName,
        subDescription:
          item.amc_sub_type || item.amc_type || serviceName,
        areaQty,
        uom: resolveUom(item),
        visit,
        rate,
        amount,
        hasPayable,
        duration,                                       // ✅ keep for reference
        months: durationValueToMonths(duration),        // ✅ optional display
        discountPct: getDiscountForDuration(duration),  // ✅ optional display
      };
    });

    const cgstRate = 9;
    const sgstRate = 9;
    const cgstAmount = subtotal * (cgstRate / 100);
    const sgstAmount = subtotal * (sgstRate / 100);
    const grandTotal = subtotal + cgstAmount + sgstAmount;

    const formatAddress = (addr, city, state, pincode) => {
      const parts = [addr, city, state, pincode].filter(Boolean);
      return parts.join(", ");
    };

    return {
      buyer: {
        name: form.name || "NA",
        company: form.company_name || "",
        address: formatAddress(
          form.address,
          form.city,
          form.state,
          form.pincode
        ),
        mobile: form.phone || "",
        email: form.email || "",
      },
      consignee: {
        name: form.shipping_name || form.name || "NA",
        company: form.shipping_company || form.company_name || "",
        address: formatAddress(
          form.shipping_address,
          form.shipping_city,
          form.shipping_state,
          form.shipping_pincode
        ),
        mobile: form.shipping_mobile || form.phone || "",
        email: form.shipping_email || form.email || "",
      },
      items,
      subtotal,
      cgstRate,
      cgstAmount,
      sgstRate,
      sgstAmount,
      grandTotal,
      grandTotalWords: numberToWords(Math.round(grandTotal)),
      currency: quoteSummary.currency || "INR",
    };
  }, [activeQuoteItems, form, quoteSummary]);

  const closeFromBackdrop = useCallback(() => {
    if (submitting) return;
    if (swalOpenRef.current) return;
    onClose?.();
  }, [submitting, onClose]);

  /* ------------------------------------------------------------------ *
   * 11. Build table rows as an array
   * ------------------------------------------------------------------ */
  const tableBodyRows = useMemo(() => {
    const rows = [];
    const hasPricedItems = quotationData.items.some((item) => item.hasPayable);

    quotationData.items.forEach((item) => {
      rows.push(
        <tr key={`item-${item.sr}`}>
          <td>{item.sr}</td>
          <td
            style={{
              maxWidth: "250px",
              overflowWrap: "anywhere",
            }}
          >
            {item.description}
            <small className={styles.tableDuration}>{item.duration}</small>
          </td>
          <td>{item.areaQty}</td>
          <td>{item.uom}</td>
          <td>{item.visit}</td>
          <td>{item.hasPayable ? inr(item.rate, quotationData.currency) : "—"}</td>
          <td className={styles.moneyCell}>
            {item.hasPayable ? inr(item.amount, quotationData.currency) : "On request"}
          </td>
        </tr>
      );
    });

    const totalRowClass = styles.quotationPreview__totalRow;
    const grandTotalRowClass = `${styles.quotationPreview__totalRow} ${styles["quotationPreview__totalRow--grand"]}`;

    // Total row
    rows.push(
      <tr key="total-row" className={totalRowClass}>
        <td
          colSpan="6"
          style={{ textAlign: "right", fontWeight: "bold", paddingRight: "1rem" }}
        >
          Subtotal (priced services)
        </td>
        <td style={{ fontWeight: "bold", textAlign: "right" }}>
          {hasPricedItems ? inr(quotationData.subtotal, quotationData.currency) : "—"}
        </td>
      </tr>
    );

    // CGST row
    rows.push(
      <tr key="cgst-row" className={totalRowClass}>
        <td
          colSpan="6"
          style={{ textAlign: "right", fontWeight: "bold", paddingRight: "1rem" }}
        >
          CGST @ {quotationData.cgstRate}%
        </td>
        <td style={{ textAlign: "right" }}>
          {hasPricedItems ? inr(quotationData.cgstAmount, quotationData.currency) : "—"}
        </td>
      </tr>
    );

    // SGST row
    rows.push(
      <tr key="sgst-row" className={totalRowClass}>
        <td
          colSpan="6"
          style={{ textAlign: "right", fontWeight: "bold", paddingRight: "1rem" }}
        >
          SGST @ {quotationData.sgstRate}%
        </td>
        <td style={{ textAlign: "right" }}>
          {hasPricedItems ? inr(quotationData.sgstAmount, quotationData.currency) : "—"}
        </td>
      </tr>
    );

    // Grand Total row
    rows.push(
      <tr key="grand-total-row" className={grandTotalRowClass}>
        <td
          colSpan="6"
          style={{ textAlign: "right", fontWeight: "bold", paddingRight: "1rem" }}
        >
          Estimated grand total
        </td>
        <td style={{ fontWeight: "bold", textAlign: "right" }}>
          {hasPricedItems ? inr(quotationData.grandTotal, quotationData.currency) : "On request"}
        </td>
      </tr>
    );

    // Grand total in words is applicable only to priced services.
    if (hasPricedItems) rows.push(
      <tr
        key="grand-total-words-row"
        className={styles.quotationPreview__wordsRow}
      >
        <td
          colSpan="7"
          style={{
            textAlign: "left",
            fontWeight: "bold",
            paddingLeft: "1rem",
          }}
        >
          Estimated total in words: {quotationData.currency} {quotationData.grandTotalWords} only.
        </td>
      </tr>
    );

    return rows;
  }, [quotationData]);

  /* ------------------------------------------------------------------ *
   * EXTRACTED JSX: View Mode Content
   * ------------------------------------------------------------------ */
  const viewModeContent = (
    <div className={styles.quotationPreview}>
      <div className={styles.quotationPreview__headerGrid}>
        <div className={styles.quotationPreview__headerCol}>
          <h4>Bill to</h4>
          <div className={styles.quotationPreview__addressBlock}>
            <strong>
              {quotationData.buyer.company || quotationData.buyer.name}
            </strong>
            <p>{quotationData.buyer.address}</p>
            {quotationData.buyer.mobile && (
              <p>Phone: {quotationData.buyer.mobile}</p>
            )}
            {quotationData.buyer.email && (
              <p>Email: {quotationData.buyer.email}</p>
            )}
          </div>
        </div>
        <div className={styles.quotationPreview__headerCol}>
          <h4>Ship to</h4>
          <div className={styles.quotationPreview__addressBlock}>
            <strong>
              {quotationData.consignee.company || quotationData.consignee.name}
            </strong>
            <p>{quotationData.consignee.address}</p>
            {quotationData.consignee.mobile && (
              <p>Phone: {quotationData.consignee.mobile}</p>
            )}
            {quotationData.consignee.email && (
              <p>Email: {quotationData.consignee.email}</p>
            )}
          </div>
        </div>
      </div>

      <h3 className={styles.previewTableHeading}>Service breakdown</h3>
      <div className={styles.quotationPreview__tableWrapper} role="region" aria-label="Quotation service breakdown" tabIndex={0}>
        <table className={styles.quotationPreview__table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Service description</th>
              <th>Area / qty</th>
              <th>UOM</th>
              <th>Visits</th>
              <th>Rate ({quotationData.currency})</th>
              <th>Amount ({quotationData.currency})</th>
            </tr>
          </thead>
          <tbody>{tableBodyRows}</tbody>
        </table>
      </div>
      <p className={styles.previewNote}>
        This is an estimated quotation{quotationData.items.some((item) => !item.hasPayable) ? " excluding services priced on request" : ""}. Final charges and taxes will be confirmed in the generated quotation.
      </p>
    </div>
  );

  /* ------------------------------------------------------------------ *
   * EXTRACTED JSX: Edit Mode Content
   * ------------------------------------------------------------------ */
  const editModeContent = (
    <div className={styles.editModeContainer}>
      <div className={styles.formSection}>
        <h3 className={styles.formSection__label}><UserRound size={19} aria-hidden="true"/>Contact details</h3>
        <div className={styles.cartModal__grid}>
          <label>
            <span>Full name *</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ananya Sharma"
              autoComplete="name"
              required
              suppressHydrationWarning
            />
          </label>
          <label>
            <span>Company name</span>
            <input
              type="text"
              name="company_name"
              value={form.company_name}
              onChange={handleChange}
              placeholder="e.g. ABC Technologies Pvt Ltd"
              autoComplete="organization"
              suppressHydrationWarning
            />
          </label>
          <label>
            <span>Phone *</span>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              autoComplete="tel"
              required
              suppressHydrationWarning
            />
          </label>
          <label>
            <span>Email *</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@company.com"
              autoComplete="email"
              required
              suppressHydrationWarning
            />
          </label>
        </div>
      </div>

      <div className={styles.formSection}>
        <h3 className={styles.formSection__label}><MapPin size={19} aria-hidden="true"/>Billing details</h3>
        <div className={styles.cartModal__grid}>
  <label className={styles.cartModal__full}>
    <span>Service address *</span>
    <textarea
      name="address"
      rows="2"
      value={form.address}
      onChange={handleChange}
      placeholder="Building, street, area"
      autoComplete="street-address"
      required
      suppressHydrationWarning
    />
  </label>

  <LocalityLookup onSelect={(row) => applyLocality("billing", row)} disabled={isViewMode} />

  {/* Pincode FIRST — triggers auto-fetch of City & State */}
  <label>
    <span>
      PIN code *
      {pinLookup.billing.loading && (
        <small style={{ marginLeft: 8, opacity: 0.7 }}>fetching…</small>
      )}
    </span>
    <input
      type="text"
      name="pincode"
      value={form.pincode}
      onChange={handleChange}
      placeholder="400069"
      inputMode="numeric"
      autoComplete="postal-code"
      pattern="[1-9][0-9]{5}"
      maxLength={6}
      required
      suppressHydrationWarning
    />
    {pinLookup.billing.error && (
      <small style={{ color: "#c0392b", marginTop: 4, display: "block" }}>
        {pinLookup.billing.error}
      </small>
    )}
  </label>

  <label>
    <span>City *</span>
    <input
      type="text"
      name="city"
      value={form.city}
      onChange={handleChange}
      placeholder="Mumbai"
      autoComplete="address-level2"
      required
      suppressHydrationWarning
    />
  </label>

  <label>
    <span>State *</span>
    <input
      type="text"
      name="state"
      value={form.state}
      onChange={handleChange}
      placeholder="Maharashtra"
      autoComplete="address-level1"
      required
      suppressHydrationWarning
    />
  </label>

  <fieldset className={styles.property}>
    <legend>Property type</legend>
    <div>
      {PROPERTY_TYPES.map(([type, Icon]) => (
        <label key={type}>
          <input type="radio" name="property_type" value={type}
            checked={(form.property_type || "Commercial") === type}
            onChange={handleChange} />
          <span><Icon size={17} aria-hidden="true"/>{type}</span>
        </label>
      ))}
    </div>
  </fieldset>
</div>
      </div>

      <div className={styles.formSection}>
        <div className={styles.formSection__head}>
          <h3 className={styles.formSection__label}><Truck size={19} aria-hidden="true"/>Shipping details</h3>
          <label className={styles.cartModal__checkbox}>
            <input
              type="checkbox"
              checked={form.sameAsSite}
              onChange={handleSameAsSiteToggle}
              disabled={isViewMode}
              aria-readonly={isViewMode}
              suppressHydrationWarning
            />
            <span className={styles.checkIcon} aria-hidden="true"><Check size={14} strokeWidth={3}/></span>
            <span className={styles.cartModal__checkboxLabel}>
              Same as billing
            </span>
          </label>
        </div>
        {shippingLocked ? (
          <p className={styles.shippingNote}>We’ll use your billing address, email and phone for shipping.</p>
        ) : (
        <div className={styles.cartModal__grid}>
  <label className={styles.cartModal__full}>
    <span>Shipping address *</span>
    <textarea
      name="shipping_address"
      rows="2"
      value={form.shipping_address}
      onChange={handleChange}
      placeholder="Building, street, area"
      autoComplete="shipping street-address"
      required
      disabled={shippingLocked}
      suppressHydrationWarning
    />
  </label>

  <LocalityLookup onSelect={(row) => applyLocality("shipping", row)} disabled={shippingLocked || isViewMode} />

  {/* Pincode FIRST — triggers auto-fetch of City & State */}
  <label>
    <span>
      Shipping PIN code *
      {pinLookup.shipping.loading && (
        <small style={{ marginLeft: 8, opacity: 0.7 }}>fetching…</small>
      )}
    </span>
    <input
      type="text"
      name="shipping_pincode"
      value={form.shipping_pincode}
      onChange={handleChange}
      placeholder="400069"
      inputMode="numeric"
      autoComplete="shipping postal-code"
      pattern="[1-9][0-9]{5}"
      maxLength={6}
      required
      disabled={shippingLocked}
      suppressHydrationWarning
    />
    {pinLookup.shipping.error && (
      <small style={{ color: "#c0392b", marginTop: 4, display: "block" }}>
        {pinLookup.shipping.error}
      </small>
    )}
  </label>

  <label>
    <span>Shipping City *</span>
    <input
      type="text"
      name="shipping_city"
      value={form.shipping_city}
      onChange={handleChange}
      placeholder="Mumbai"
      autoComplete="shipping address-level2"
      required
      disabled={shippingLocked}
      suppressHydrationWarning
    />
  </label>

  <label>
    <span>Shipping State *</span>
    <input
      type="text"
      name="shipping_state"
      value={form.shipping_state}
      onChange={handleChange}
      placeholder="Maharashtra"
      autoComplete="shipping address-level1"
      required
      disabled={shippingLocked}
      suppressHydrationWarning
    />
  </label>

  <label>
    <span>Shipping email *</span>
    <input
      type="email"
      name="shipping_email"
      value={form.shipping_email}
      onChange={handleChange}
      placeholder="you@company.com"
      autoComplete="shipping email"
      required
      disabled={shippingLocked}
      suppressHydrationWarning
    />
  </label>

  <label>
    <span>Shipping phone *</span>
    <input
      type="tel"
      name="shipping_mobile"
      value={form.shipping_mobile}
      onChange={handleChange}
      placeholder="+91 98765 43210"
      autoComplete="shipping tel"
      required
      disabled={shippingLocked}
      suppressHydrationWarning
    />
  </label>
</div>
        )}
      </div>


    </div>
  );

  const hasPricedRows = previewRows.some((row) => row.hasPayable);
  const pendingRows = previewRows.filter((row) => !row.hasPayable).length;
  const estimatedSubtotal = Number(quoteSummary.subtotal) || 0;
  const contractDiscount = Math.max(0, Number(quoteSummary.totalDiscount) || 0);
  const currency = quoteSummary.currency || "INR";

  // Keep the modal outside the page's stacking context and clipping ancestors.
  if (!portalReady) return null;

  return createPortal(
    <div className={styles.cartModal} role="dialog" aria-modal="true"
      aria-labelledby={titleId} onClick={closeFromBackdrop} suppressHydrationWarning>
      <div ref={panelRef} tabIndex={-1} className={styles.cartModal__panel}
        onClick={(e) => e.stopPropagation()}>
        <header className={styles.cartModal__head}>
          <div className={styles.headerRow}>
            <div>
              <h2 id={titleId}>{isViewMode ? "Review " : isBulk ? "Quotation " : "Service "}
                <span>{isViewMode ? "quotation" : isBulk ? "details" : "quotation"}</span>
              </h2>
              <p>{isViewMode ? "Check your addresses and service charges before sending your request." : "Enter your details to preview your quotation. Fields marked * are required."}</p>
            </div>
            <ol className={styles.steps} aria-label="Quotation progress">
              <li className={!isViewMode ? styles.stepCurrent : styles.stepDone} aria-current={!isViewMode ? "step" : undefined}>
                <span aria-hidden="true">{isViewMode ? <Check size={15}/> : "1"}</span> Details
              </li>
              <li className={isViewMode ? styles.stepCurrent : ""} aria-current={isViewMode ? "step" : undefined}>
                <span aria-hidden="true">2</span> Review
              </li>
            </ol>
            <button type="button" className={styles.cartModal__close} aria-label="Close quotation"
              onClick={closeFromBackdrop} disabled={submitting}><X size={21}/></button>
          </div>
        </header>

        <form id={QUOTE_FORM_ID} className={styles.cartModal__form}
          onSubmit={handleFormSubmit} noValidate={false}
          data-view-mode={isViewMode ? "true" : "false"} aria-busy={submitting}>
          <div ref={bodyRef} className={styles.modalBody}>
            {isViewMode ? (
              <div className={styles.reviewContent}>
                <div className={styles.cartModal__previewBanner} role="status">
                  <ReceiptText size={17} aria-hidden="true"/><strong>Quotation preview</strong><span>Use Edit details to make changes.</span>
                </div>
                {viewModeContent}
              </div>
            ) : (
              <div className={styles.checkoutGrid}>
                {editModeContent}
                <aside className={styles.summaryColumn} aria-label="Selected services and estimated price">
                  <section className={styles.summaryCard}>
                    <header className={styles.summaryHead}>
                      <h3><ClipboardList size={19} aria-hidden="true"/>Selected services</h3><span>{previewRows.length}</span>
                    </header>
                    <div className={styles.cartModal__preview}>
                      {previewRows.map((row) => (
                        <div key={row.key} className={styles.cartModal__previewRow}>
                          <div className={styles.cartModal__previewThumb} aria-hidden="true">{row.thumb}</div>
                          <div className={styles.cartModal__previewInfo}>
                            <strong>{row.title}</strong>
                            <span>{[row.subtitle, row.duration].filter(Boolean).join(" · ")}</span>
                            <strong className={styles.cartModal__previewPrice}>{row.amount}</strong>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                  <section className={styles.summaryCard}>
                    <header className={styles.summaryHead}><h3><ReceiptText size={19} aria-hidden="true"/>Price details</h3></header>
                    <div className={styles.summaryBody}>
                      <dl className={styles.priceRows}>
                        <div><dt>Service price</dt><dd>{hasPricedRows ? inr(estimatedSubtotal + contractDiscount, currency) : "—"}</dd></div>
                        {contractDiscount > 0 && <div><dt>Contract discount</dt><dd className={styles.discount}>−{inr(contractDiscount, currency)}</dd></div>}
                        {pendingRows > 0 && <div><dt>On-request services</dt><dd>{pendingRows}</dd></div>}
                        <div><dt>Taxes &amp; fees</dt><dd>In quotation</dd></div>
                      </dl>
                      <div className={styles.estimatedTotal}>
                        <span>Estimated subtotal</span>
                        <strong>{hasPricedRows ? inr(estimatedSubtotal, currency) : "On request"}</strong>
                      </div>
                      <p className={styles.taxNote}>Excludes taxes{pendingRows > 0 ? " and services priced on request" : ""}.</p>
                      <div className={styles.coverage}>
                        <div><span>Total visits</span><strong>{quoteSummary.totalVisits}</strong></div>
                        <div><span>Total units</span><strong>{quoteSummary.totalUnits}</strong></div>
                      </div>
                    </div>
                  </section>
                </aside>
              </div>
            )}
          </div>
          <footer className={styles.cartModal__actions}>
            <button type="button" className={styles.cancelButton} onClick={closeFromBackdrop} disabled={submitting}>Cancel</button>
            <div className={styles.footerActions}>
              {isViewMode ? (
                <>
                  <button type="button" className={styles.secondaryButton} onClick={handleEditDetails} disabled={submitting}><Pencil size={15} aria-hidden="true"/>Edit details</button>
                  <button type="button" className={styles.primaryButton} onClick={onSubmit} disabled={submitting}>
                    {submitting ? "Submitting…" : "Request confirmation"}
                    {!submitting && <ArrowRight size={18} aria-hidden="true"/>}
                  </button>
                </>
              ) : (
                <button type="submit" data-intent="preview" className={styles.primaryButton} disabled={submitting}>
                  Preview quotation <ArrowRight size={18} aria-hidden="true"/>
                </button>
              )}
            </div>
          </footer>
        </form>
      </div>
    </div>,
    document.body
  );
}
