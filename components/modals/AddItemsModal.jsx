"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useId,
} from "react";

import { createPortal } from "react-dom";

import "./AddItemsModal.scss";

const API_BASE = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://localhost:5000/api"
).replace(/\/+$/, "");

const SECTORS = [
  "Commercial",
  "Industrial",
  "Residential",
];

// ==========================================
// API ITEM NORMALIZATION
// ==========================================

function normalizeItem(item) {
  return {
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

    custom_min_amount:
      Number(item.customMinAmount) || 0,

    custom_certification_charge:
      Number(item.customCertificationCharge) || 0,

    currency: item.currency,
    price_uom: item.priceUom,

    custom_max_visit: item.customMaxVisit,
    custom_duration_months: item.customDurationMonths,

    custom_discount_percentage:
      Number(item.customDiscountPercentage) || 0,

    item_value_cost: item.itemValueCost || [],
  };
}

// Use the existing API photos; broken or missing images never break the catalogue.
function CatalogueImage({ src, name, className }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const valid = typeof src === "string" && src.trim() && failedSrc !== src;
  return (
    <span className={className} aria-hidden="true">
      {valid ? (
        <img src={src} alt="" loading="lazy" onError={() => setFailedSrc(src)} />
      ) : (
        <span>{String(name || "AMC").slice(0, 2).toUpperCase()}</span>
      )}
    </span>
  );
}

const itemPhoto = (item) =>
  item.itemImage || item.item_image || item.serviceImage || item.service_image ||
  item.image || "";

// ==========================================
// MODAL
// ==========================================
import { useRouter, usePathname } from "next/navigation";
export default function AddItemsModal({
  styles,
  onAdd,
  onRemove,
  isAdded,
  cart,
  onClearAll,
  onClose,
})
 
{
    const router = useRouter();

      const pathname = usePathname();

  const [portalReady, setPortalReady] = useState(false);
  const dialogRef = useRef(null);
  const mainRef = useRef(null);
  const summaryRef = useRef(null);
  const titleId = useId();

  useEffect(() => setPortalReady(true), []);

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] =
    useState(null);

  const [items, setItems] = useState([]);

  const [activeSector, setActiveSector] =
    useState("");

  const [activeSubType, setActiveSubType] =
    useState("All");

  const [search, setSearch] = useState("");
  const [serviceSearch, setServiceSearch] =
    useState("");

  const [servicesLoading, setServicesLoading] =
    useState(true);

  const [itemsLoading, setItemsLoading] =
    useState(false);

  const [servicesError, setServicesError] =
    useState("");

  const [itemsError, setItemsError] =
    useState("");

  const [serviceRetry, setServiceRetry] = useState(0);
  const [itemRetry, setItemRetry] = useState(0);

  // ========================================
  // STEP 1: FETCH SERVICES
  // ========================================

  useEffect(() => {
    const controller = new AbortController();

    async function fetchServices() {
      setServicesLoading(true);
      setServicesError("");

      try {
        const response = await fetch(
          `${API_BASE}/services`,
          {
            method: "GET",
            headers: {
              Accept: "application/json",
            },
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        const list = Array.isArray(data)
          ? data
          : data.data;

        if (!Array.isArray(list)) {
          throw new Error("Invalid services response");
        }

        const visibleServices = list
          .filter((service) => {
            const visible =
              service.isViewWebsite ??
              service.customIsViewWebsite ??
              1;

            return Number(visible) === 1;
          })
          .map((service) => ({
            ...service,

            name:
              service.amcType ||
              service.amcTypeName ||
              service.amc_type ||
              service.name ||
              "",

            image:
              service.serviceImage ||
              service.service_image ||
              "",
          }))
          .filter((service) => service.name);

        const uniqueServices = Array.from(new Map(visibleServices.map(service => [service.name, service])).values());
        if (controller.signal.aborted) return;
        setServices(uniqueServices);
        if (uniqueServices.length) setItemsLoading(true);
        setSelectedService(previous => uniqueServices.find(service => service.name === previous?.name) || uniqueServices[0] || null);
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error("Services fetch failed:", error);

        setServicesError(
          "Unable to load services. Please retry."
        );
      } finally {
        if (!controller.signal.aborted) {
          setServicesLoading(false);
        }
      }
    }

    fetchServices();

    return () => controller.abort();
  }, [serviceRetry]);

  // ========================================
  // STEP 2: FETCH SELECTED SERVICE ITEMS
  // ========================================

  useEffect(() => {
    if (!selectedService) return;

    const controller = new AbortController();

    async function fetchServiceItems() {
      setItemsLoading(true);
      setItemsError("");
      setItems([]);

      try {
        const serviceName = encodeURIComponent(
          selectedService.name
        );

        const url =
          `${API_BASE}/items/amc-type/${serviceName}`;

        console.log("[AMC Service Items]", url);

        const response = await fetch(url, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();

        const list = Array.isArray(data)
          ? data
          : data.data;

        if (!Array.isArray(list)) {
          throw new Error("Invalid items response");
        }

        const normalizedItems = list.filter(item => Number(item.customIsViewWebsite ?? 1) === 1).map(normalizeItem);
        if (controller.signal.aborted) return;
        setItems(normalizedItems);
        const defaultSector = SECTORS.find(sector => normalizedItems.some(item => String(item.sector_type || "").trim().toLowerCase() === sector.toLowerCase()));
        setActiveSector(defaultSector || "");
        setActiveSubType("All");
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error("Service items fetch failed:", error);

        setItemsError(
          "Unable to load service items. Please retry."
        );
      } finally {
        if (!controller.signal.aborted) {
          setItemsLoading(false);
        }
      }
    }

    fetchServiceItems();

    return () => controller.abort();
  }, [selectedService, itemRetry]);

  // ========================================
  // SELECT SERVICE
  // ========================================

  function handleSelectService(service) {
    if (selectedService?.name === service.name) return;
    setItems([]);
    setItemsError("");
    setItemsLoading(true);

    setActiveSector("");
    setActiveSubType("All");
    setSearch("");

    setSelectedService(service);
  }

  function handleBack() {
    setSelectedService(null);
    setItems([]);
    setSearch("");
    setActiveSector("");
    setActiveSubType("All");
    setItemsError("");
  }

  function handleSectorChange(sector) {
    setActiveSector(sector);
    setActiveSubType("All");
  }

  // ========================================
  // SERVICE SEARCH
  // ========================================

  const filteredServices = useMemo(() => {
    const query = serviceSearch.trim().toLowerCase();

    return services.filter((service) =>
      service.name.toLowerCase().includes(query)
    );
  }, [services, serviceSearch]);

  // ========================================
  // SECTOR FILTER
  // ========================================

  const sectorItems = useMemo(() => {
    return items.filter(
      (item) =>
        String(item.sector_type || "").trim().toLowerCase() === activeSector.toLowerCase()
    );
  }, [items, activeSector]);

  // ========================================
  // DYNAMIC SUBTYPE FILTER
  // ========================================

  const subTypes = useMemo(() => {
    return [
      "All",
      ...new Set(
        sectorItems
          .map((item) => item.amc_sub_type_name)
          .filter(Boolean)
      ),
    ];
  }, [sectorItems]);

  // ========================================
  // FINAL FILTERED ITEMS
  // ========================================

  const filteredCatalog = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sectorItems.filter((item) => {
      if (
        activeSubType !== "All" &&
        item.amc_sub_type_name !== activeSubType
      ) {
        return false;
      }

      if (!query) return true;

      return [
        item.item_name,
        item.item_code,
        item.amc_type_name,
        item.amc_sub_type_name,
      ].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(query)
      );
    });
  }, [sectorItems, activeSubType, search]);

  // ========================================
  // SECTOR COUNTS
  // ========================================

  const sectorCounts = useMemo(() => {
    return Object.fromEntries(
      SECTORS.map((sector) => [
        sector,
        items.filter(
          (item) =>
            String(item.sector_type || "")
              .trim()
              .toLowerCase() === sector.toLowerCase()
        ).length,
      ])
    );
  }, [items]);


  // ========================================
// DONE - VIEW CART
// ========================================

function handleDoneViewCart() {
  const hasItems = Array.isArray(cart) && cart.length > 0;

  onClose?.();

  if (hasItems && pathname === "/") {
    router.push("/quote-cart");
  }
}

  // Keep the modal above the fixed navbar and restore focus/scroll on close.
  useEffect(() => {
    if (!portalReady) return;
    const previous = document.activeElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = old;
      if (previous && typeof previous.focus === "function") {
        previous.focus({ preventScroll: true });
      }
    };
  }, [portalReady]);

  useEffect(() => {
    if (!portalReady) return;
    const key = (e) => {
      if (e.key === "Escape") {
        // Do not also run the cart page's Escape handler.
        e.stopImmediatePropagation();
        onClose?.();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = Array.from(dialogRef.current?.querySelectorAll(
        'button:not(:disabled), input:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]'
      ) || []).filter((el) => el.getClientRects().length && el.tabIndex >= 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      if (!dialogRef.current?.contains(active) || active === dialogRef.current ||
          (e.shiftKey && active === first) || (!e.shiftKey && active === last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener("keydown", key, true);
    return () => document.removeEventListener("keydown", key, true);
  }, [portalReady, onClose]);

  const selected = Array.isArray(cart) ? cart : [];
  const money = (item) => Number(item.rate) > 0
    ? new Intl.NumberFormat("en-IN", { style: "currency", currency: item.currency || "INR" }).format(Number(item.rate))
    : "On request";

  const pickService = (service) => {
    if (selectedService?.name !== service.name) handleSelectService(service);
    // Mobile/tablet use one scrollable workspace.
    if (typeof window !== "undefined" && window.innerWidth <= 800) {
      mainRef.current?.scrollIntoView({ block: "start", behavior: "auto" });
    }
  };

  if (!portalReady) return null;

  return createPortal(
    <div className="asm-overlay" onClick={onClose}>
      <section className="amc-service-modal" ref={dialogRef}
        tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}>

        <header className="asm-header">
          <div>
            <h2 id={titleId}>Add AMC services</h2>
            <p>Choose services for your maintenance quotation.</p>
          </div>
          <button type="button" className="asm-close" aria-label="Close catalogue" onClick={onClose}>×</button>
        </header>

        <div className="asm-workspace">
          <aside className="asm-sidebar" aria-label="Service categories">
            <div className="asm-section-head">
              <h3>Service categories</h3>
              <span className="asm-count">{services.length}</span>
            </div>
            <input aria-label="Search services" className="asm-search" type="search"
              placeholder="Search services…" value={serviceSearch}
              onChange={(e) => setServiceSearch(e.target.value)} />

            {servicesLoading ? (
              <p className="asm-status" role="status">Loading services…</p>
            ) : servicesError ? (
              <div className="asm-status" role="alert">
                {servicesError}
                <button type="button" className="asm-retry" onClick={() => setServiceRetry((v) => v + 1)}>Retry</button>
              </div>
            ) : filteredServices.length ? (
              <div className="asm-category-list">
                {filteredServices.map((service) => {
                  const active = selectedService?.name === service.name;
                  return (
                    <button type="button" key={service.name} aria-pressed={active}
                      className={`asm-service-card ${active ? "is-active" : ""}`}
                      onClick={() => pickService(service)}>
                      <CatalogueImage src={service.image} name={service.name} className="asm-service-image" />
                      <strong>{service.name}</strong>
                      <span className="asm-arrow" aria-hidden="true">›</span>
                    </button>
                  );
                })}
              </div>
            ) : <p className="asm-status">No matching services.</p>}
          </aside>

          <main className="asm-main" ref={mainRef} aria-label="Available service items">
            {!selectedService ? (
              <div className="asm-empty" role="status">
                {servicesLoading ? "Loading services…" : servicesError ? "Unable to load services." : "No services available."}
              </div>
            ) : (
              <>
                <div className="asm-main-title">
                  <CatalogueImage src={selectedService.image} name={selectedService.name} className="asm-heading-image" />
                  <div>
                    <h3>{selectedService.name}</h3>
                    <p>Choose items for your property sector.</p>
                  </div>
                </div>
                {(itemsLoading || (!activeSector && !items.length && servicesLoading)) ? (
                  <div className="asm-empty" role="status" aria-live="polite">
                    <span className="asm-loader" aria-hidden="true" /> Loading service items…
                  </div>
                ) : itemsError ? (
                  <div className="asm-empty" role="alert">
                    {itemsError}
                    <button type="button" className="asm-retry" onClick={() => setItemRetry((v) => v + 1)}>Retry</button>
                  </div>
                ) : (
                  <>
                    <div className="asm-filter">
                      <span className="asm-filter-label">Property sector</span>
                      <div className="asm-sector-tabs" aria-label="Property sector">
                        {SECTORS.map((sector) => (
                          <button type="button" key={sector} disabled={!sectorCounts[sector]}
                            aria-pressed={activeSector === sector}
                            className={`asm-sector ${activeSector === sector ? "is-active" : ""}`}
                            onClick={() => handleSectorChange(sector)}>
                            {sector}<span>{sectorCounts[sector]}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    {!activeSector ? (
                      <div className="asm-empty">
                        <h3>{items.length ? "Select your property sector" : "No items available"}</h3>
                        <p>{items.length ? "Available items will appear here." : "Choose another service."}</p>
                      </div>
                    ) : (
                      <>
                        <div className="asm-tools">
                          <input aria-label="Search items" className="asm-search" type="search"
                            placeholder="Search items…" value={search} onChange={(e) => setSearch(e.target.value)} />
                          {subTypes.length > 1 && (
                            <select aria-label="Service type" className="asm-search" value={activeSubType}
                              onChange={(e) => setActiveSubType(e.target.value)}>
                              {subTypes.map((type) => (
                                <option key={type} value={type}>{type === "All" ? "All service types" : type}</option>
                              ))}
                            </select>
                          )}
                        </div>
                        <div className="asm-results" role="status">
                          {filteredCatalog.length} {filteredCatalog.length === 1 ? "item" : "items"} available
                        </div>
                        {filteredCatalog.length ? (
                          <div className="asm-product-grid">
                            {filteredCatalog.map((it) => {
                              const added = isAdded(it.item_code);
                              const name = it.item_name || it.item_code || "AMC item";
                              return (
                                <article className={`asm-item ${added ? "is-added" : ""}`} key={it.item_code}>
                                  <CatalogueImage src={itemPhoto(it) || selectedService.image} name={name} className="asm-item-image" />
                                  <div className="asm-item-info">
                                    <small>{it.amc_sub_type_name || activeSector}</small>
                                    <h4>{name}</h4>
                                    <div className="asm-rate">
                                      {Number(it.rate) > 0 && <span>Base rate</span>}
                                      <strong>{money(it)}</strong>
                                    </div>
                                  </div>
                                  <button type="button" className={`asm-add ${added ? "is-added" : ""}`}
                                    disabled={added && !onRemove}
                                    aria-label={added ? (onRemove ? `Remove ${name} from cart` : `${name} is in cart`) : `Add ${name} to cart`}
                                    onClick={(e) => added ? onRemove?.(it, e.currentTarget) : onAdd(it, e.currentTarget)}>
                                    {added ? (onRemove ? "✓ Added · Remove" : "✓ Added") : "+ Add to cart"}
                                  </button>
                                </article>
                              );
                            })}
                          </div>
                        ) : <div className="asm-empty"><h3>No matching items</h3><p>Try a different search or service type.</p></div>}
                      </>
                    )}
                  </>
                )}
              </>
            )}
          </main>

          <aside className="asm-summary" ref={summaryRef} aria-label="Selected cart items">
            <div className="asm-summary-card">
              <div className="asm-section-head">
                <h3>Your selection</h3><span className="asm-count">{selected.length}</span>
              </div>
              {selected.length ? (
                <>
                  <ul className="asm-selection-list">
                    {selected.map((line) => {
                      const name = line.item_name || line.item_code || "AMC item";
                      const categoryPhoto = services.find((service) => service.name === (line.amc_type_name || line.amc_type || line.amcTypeName || line.amcType))?.image;
                      return (
                        <li className="asm-selected" key={line.item_code}>
                          <CatalogueImage src={itemPhoto(line) || categoryPhoto} name={name} className="asm-selected-image" />
                          <div className="asm-selected-info">
                            <strong>{name}</strong>
                            <small>{line.sector_type || "AMC item"}</small>
                          </div>
                          {onRemove && <button type="button" aria-label={`Remove ${name}`}
                            onClick={(e) => onRemove(line, e.currentTarget)}>×</button>}
                        </li>
                      );
                    })}
                  </ul>
                  {onClearAll && <button type="button" className="asm-clear" onClick={onClearAll}>Clear all items</button>}
                </>
              ) : (
                <div className="asm-empty asm-empty-selection">
                  <span className="asm-empty-icon" aria-hidden="true">🛒</span>
                  <h4>Your selection is empty</h4>
                  <p>Add services to build your quotation.</p>
                </div>
              )}
              <div className="asm-summary-note">Configure quantities, visits and duration in your quote cart. Final prices are calculated there.</div>
            </div>
          </aside>
        </div>

        <footer className="asm-footer">
          <div className="asm-footer-count" aria-live="polite">
            <strong>{selected.length} {selected.length === 1 ? "item" : "items"} selected</strong>
            <small>Review and customize your services in the cart.</small>
          </div>
          <div className="asm-footer-actions">
            {selected.length > 0 && (
              <button type="button" className="asm-selection-link"
                onClick={() => summaryRef.current?.scrollIntoView({ block: "start", behavior: "auto" })}>View selection</button>
            )}
            <button type="button" className="asm-done" onClick={handleDoneViewCart}>
              {selected.length ? "Done · View cart" : "Close catalogue"} <span aria-hidden="true">→</span>
            </button>
          </div>
        </footer>
      </section>
    </div>,
    document.body
  );
}
