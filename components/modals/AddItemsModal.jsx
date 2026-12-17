"use client";

import React, {
  useState,
  useEffect,
  useMemo,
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

  // ========================================
  // RENDER
  // ========================================

  useEffect(() => {
    if (!portalReady) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = old; };
  }, [portalReady]);
  useEffect(() => {
    const key = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose]);
  const selected = Array.isArray(cart) ? cart : [];
  const money = (item) => Number(item.rate) > 0 ? new Intl.NumberFormat("en-IN", {style:"currency", currency: item.currency || "INR"}).format(Number(item.rate)) : "On request";
  if (!portalReady) return null;
  return createPortal(
    <div className="asm-overlay" onClick={onClose}>
      <section className="amc-service-modal" role="dialog" aria-modal="true" aria-labelledby="asm-title" onClick={e => e.stopPropagation()}>
        <header className="asm-header"><div><small>AMC SERVICE CATALOGUE</small><h2 id="asm-title">Build your maintenance plan</h2><p>Choose services and add the items your property needs.</p></div><button type="button" className="asm-close" aria-label="Close" onClick={onClose}>×</button></header>
        <div className="asm-workspace">
          <aside className="asm-sidebar"><h3>Services <span>{services.length}</span></h3><input aria-label="Search services" className="asm-search" placeholder="Search services…" value={serviceSearch} onChange={e=>setServiceSearch(e.target.value)} />
            {servicesLoading ? <p role="status">Loading services…</p> : servicesError ? <div>{servicesError}<button onClick={()=>setServiceRetry(v=>v+1)}>Retry</button></div> : filteredServices.length ? filteredServices.map(service=><button type="button" key={service.name} aria-pressed={selectedService?.name===service.name} className={`asm-service-card ${selectedService?.name===service.name ? "is-active" : ""}`} onClick={()=>{if(selectedService?.name!==service.name) handleSelectService(service);}}><span className="asm-service-image">{service.image ? <img src={service.image} alt="" /> : service.name.slice(0,2)}</span><strong>{service.name}</strong><span className="asm-arrow">›</span></button>) : <p>No services found.</p>}
          </aside>
          <main className="asm-main">
            {!selectedService ? <div className="asm-empty" role="status">{servicesLoading ? "Loading services…" : servicesError ? "Unable to load services." : "No services available."}</div> : <><div className="asm-main-title"><small>SELECTED SERVICE</small><h3>{selectedService.name}</h3></div>
            {(itemsLoading || (!activeSector && !items.length && servicesLoading)) ? <div className="asm-empty" role="status">Loading service items…</div> : itemsError ? <div className="asm-empty">{itemsError}<button onClick={()=>setItemRetry(v=>v+1)}>Retry</button></div> : <><div className="asm-filter"><label>Property sector</label><div className="asm-sector-tabs">{SECTORS.map(sector=><button type="button" key={sector} disabled={!sectorCounts[sector]} aria-pressed={activeSector===sector} className={`asm-sector ${activeSector===sector ? "is-active" : ""}`} onClick={()=>handleSectorChange(sector)}>{sector}<span>{sectorCounts[sector]}</span></button>)}</div></div>
            {!activeSector ? <div className="asm-empty"><h3>{items.length ? "Select your property sector" : "No items available"}</h3><p>{items.length ? "Available items will appear here." : "Choose another service."}</p></div> : <><div className="asm-tools">{subTypes.length>2 && <select aria-label="Service type" className="asm-search" value={activeSubType} onChange={e=>setActiveSubType(e.target.value)}>{subTypes.map(t=><option key={t} value={t}>{t==="All"?"All service types":t}</option>)}</select>}{sectorItems.length>4 && <input aria-label="Search items" className="asm-search" placeholder="Search items…" value={search} onChange={e=>setSearch(e.target.value)}/>}</div><div className="asm-results">{filteredCatalog.length} {filteredCatalog.length===1?"item":"items"} available</div>
            {filteredCatalog.length ? filteredCatalog.map(it=>{const added=isAdded(it.item_code);return <article className="asm-item" key={it.item_code}><div className="asm-item-icon">{(it.item_name||it.item_code).slice(0,2).toUpperCase()}</div><div className="asm-item-info"><strong>{it.item_name||it.item_code}</strong><small>{it.amc_sub_type_name || activeSector}</small><b>{money(it)}</b></div><button type="button" className={`asm-add ${added?"is-added":""}`} disabled={added&&!onRemove} onClick={e=>added?onRemove?.(it,e.currentTarget):onAdd(it,e.currentTarget)}>{added?"✓ Added · Remove":"+ Add"}</button></article>}) : <p>No matching items.</p>}</> }</> }</>}
          </main>
          <aside className="asm-summary"><h3>Your selection <span>{selected.length}</span></h3><p>Items added across all services.</p>{selected.length ? <>{selected.map(line=><div className="asm-selected" key={line.item_code}><div><strong>{line.item_name||line.item_code}</strong><small>{line.sector_type || "AMC item"}</small></div>{onRemove&&<button type="button" aria-label={`Remove ${line.item_name||line.item_code}`} onClick={e=>onRemove(line,e.currentTarget)}>×</button>}</div>)}{onClearAll&&<button className="asm-clear" onClick={onClearAll}>Clear all</button>}</> : <div className="asm-empty"><span>▤</span><p>No items added yet.</p></div>}</aside>
        </div>
       <footer className="asm-footer">
  <div>
    <strong>
      {selected.length}{" "}
      {selected.length === 1 ? "item" : "items"} selected
    </strong>

    <small>
      Configure quantities and visits in your cart.
    </small>
  </div>

  <button
    type="button"
    className="asm-done"
    onClick={handleDoneViewCart}
  >
    {selected.length
      ? "Done · View cart"
      : "Close catalogue"}{" "}
    →
  </button>
</footer>
      </section>
    </div>, document.body
  );
}
