"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
} from "react";

import {
  Plus,
  Check,
  LoaderCircle,
  Package,
  Search,
  RefreshCw,
  ShoppingCart,
} from "lucide-react";

import "./NavbarServiceItems.scss";

// ==========================================
// API CONFIGURATION
// ==========================================

const API_BASE = (
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  "http://localhost:5000/api"
).replace(/\/+$/, "");

// ==========================================
// NORMALIZE ITEMS
// ==========================================

function normalizeItem(item) {
  return {
    ...item,

    item_code: item.itemCode ?? item.item_code,

    item_name: item.itemName ?? item.item_name,

    stock_uom: item.uom ?? item.stock_uom,

    custom_unit:
      item.customUnit ?? item.custom_unit,

    custom_visit:
      item.customVisit ?? item.custom_visit,

    custom_type:
      item.customType ?? item.custom_type,

    sector_type: String(
      item.sectorType ?? item.sector_type ?? ""
    ).trim(),

    custom_is_view_website:
      item.customIsViewWebsite ??
      item.custom_is_view_website ??
      1,

    amc_type:
      item.amcType ?? item.amc_type,

    amc_type_name:
      item.amcTypeName ?? item.amc_type_name,

    amc_sub_type:
      item.amcSubType ?? item.amc_sub_type,

    amc_sub_type_name:
      item.amcSubTypeName ??
      item.amc_sub_type_name,

    price_list:
      item.priceList ?? item.price_list,

    rate: Number(item.rate) || 0,

    custom_min_amount:
      Number(
        item.customMinAmount ??
        item.custom_min_amount
      ) || 0,

    custom_certification_charge:
      Number(
        item.customCertificationCharge ??
        item.custom_certification_charge
      ) || 0,

    currency: item.currency || "INR",

    price_uom:
      item.priceUom ?? item.price_uom,

    custom_max_visit:
      item.customMaxVisit ??
      item.custom_max_visit,

    custom_duration_months:
      item.customDurationMonths ??
      item.custom_duration_months,

    custom_discount_percentage:
      Number(
        item.customDiscountPercentage ??
        item.custom_discount_percentage
      ) || 0,

    item_value_cost:
      item.itemValueCost ??
      item.item_value_cost ??
      [],
  };
}

// ==========================================
// ITEM IDENTIFIER
// ==========================================

function getItemKey(item) {
  return String(
    item.id ||
      [
        item.item_code,
        item.sector_type,
        item.price_list,
        item.amc_sub_type,
      ].join("|")
  );
}

// ==========================================
// COMPONENT
// ==========================================

export default function NavbarServiceItems({
  service,
  onAdd,
}) {
  const [items, setItems] = useState([]);

  const [sector, setSector] = useState("All");

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [fetchError, setFetchError] = useState("");

  const [cartError, setCartError] = useState("");

  const [addingId, setAddingId] = useState(null);

  const [addedItems, setAddedItems] = useState({});

  const [retry, setRetry] = useState(0);

  const addingRef = useRef(false);

  const serviceName =
    service?.amcType ||
    service?.amc_type ||
    service?.name ||
    "";

  // ==========================================
  // FETCH SERVICE ITEMS
  // ==========================================

  useEffect(() => {
    if (!serviceName) {
      setLoading(false);
      setFetchError("Service name is missing.");
      return;
    }

    const controller = new AbortController();

    async function fetchItems() {
      setLoading(true);
      setFetchError("");
      setCartError("");
      setItems([]);
      setSearch("");
      setSector("All");

      try {
        const url =
          `${API_BASE}/items/amc-type/` +
          encodeURIComponent(serviceName);

        console.log("Navbar service API:", url);

        const response = await fetch(url, {
          method: "GET",

          headers: {
            Accept: "application/json",
          },

          cache: "no-store",

          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `HTTP ${response.status}`
          );
        }

        const data = await response.json();

        const list = [
          data,
          data?.data,
          data?.message,
          data?.items,
          data?.data?.items,
          data?.message?.items,
        ].find(Array.isArray);

        if (!list) {
          throw new Error(
            "Invalid service items response"
          );
        }

        const normalized = list
          .map(normalizeItem)
          .filter(
            (item) =>
              Number(
                item.custom_is_view_website
              ) === 1 &&
              Boolean(item.item_name)
          );

        const uniqueItems = Array.from(
          new Map(
            normalized.map((item) => [
              getItemKey(item),
              item,
            ])
          ).values()
        );

        if (!controller.signal.aborted) {
          setItems(uniqueItems);
        }
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error(
          "Navbar service items error:",
          error
        );

        setFetchError(
          "Unable to load items. Please try again."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchItems();

    return () => controller.abort();
  }, [serviceName, retry]);

  // ==========================================
  // DYNAMIC PROPERTY SECTORS
  // ==========================================

  const sectors = useMemo(() => {
    return [
      "All",
      ...new Set(
        items
          .map((item) => item.sector_type)
          .filter(Boolean)
      ),
    ];
  }, [items]);

  // ==========================================
  // FILTER ITEMS
  // ==========================================

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesSector =
        sector === "All" ||
        item.sector_type.toLowerCase() ===
          sector.toLowerCase();

      const matchesSearch =
        !query ||
        [
          item.item_name,
          item.item_code,
          item.amc_sub_type_name,
        ].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(query)
        );

      return matchesSector && matchesSearch;
    });
  }, [items, sector, search]);

  // ==========================================
  // ADD TO CART
  // ==========================================

  async function handleAddItem(event, item) {
    event.preventDefault();
    event.stopPropagation();

    if (addingRef.current) return;

    const itemId = getItemKey(item);

    addingRef.current = true;

    setAddingId(itemId);
    setCartError("");

    try {
      if (typeof onAdd !== "function") {
        throw new Error(
          "Cart functionality is not connected."
        );
      }

      const result = await onAdd(item);

      if (
        result === false ||
        result?.success === false ||
        result?.ok === false
      ) {
        throw new Error(
          "Unable to add item to cart."
        );
      }

      setAddedItems((previous) => ({
        ...previous,

        [itemId]:
          (previous[itemId] || 0) + 1,
      }));
    } catch (error) {
      console.error("Add to cart failed:", error);

      setCartError(
        error?.message ||
          "Unable to add item to cart."
      );
    } finally {
      addingRef.current = false;
      setAddingId(null);
    }
  }

  const addedCount = Object.values(
    addedItems
  ).reduce((total, count) => total + count, 0);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="an-service-items">
        <div className="an-si-status">
          <LoaderCircle
            size={20}
            className="an-si-spinner"
          />

          <span>Loading service items...</span>
        </div>
      </div>
    );
  }

  // ==========================================
  // FETCH ERROR
  // ==========================================

  if (fetchError) {
    return (
      <div className="an-service-items">
        <div className="an-si-error">
          <p>{fetchError}</p>

          <button
            type="button"
            className="an-si-retry"
            onClick={() =>
              setRetry((value) => value + 1)
            }
          >
            <RefreshCw size={14} />
            Retry
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // INLINE ITEMS
  // ==========================================

  return (
    <div className="an-service-items">
      <div className="an-si-heading">
        <span>AVAILABLE ITEMS</span>

        <strong>{items.length}</strong>
      </div>

      {/* PROPERTY SECTOR */}

      {sectors.length > 1 && (
        <div className="an-si-filter">
          <label htmlFor="navbar-property-sector">
            Property type
          </label>

          <select
            id="navbar-property-sector"
            value={sector}
            onChange={(event) =>
              setSector(event.target.value)
            }
          >
            {sectors.map((type) => (
              <option key={type} value={type}>
                {type === "All"
                  ? "All property types"
                  : type}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* SEARCH ITEMS */}

      {items.length > 5 && (
        <div className="an-si-search">
          <Search size={16} />

          <input
            type="search"
            placeholder="Search items..."
            aria-label="Search service items"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>
      )}

      {/* RESULTS */}

      <div className="an-si-results">
        {filteredItems.length} items found
      </div>

      {/* CART ERROR */}

      {cartError && (
        <div
          className="an-si-error"
          role="alert"
        >
          {cartError}
        </div>
      )}

      {/* EMPTY ITEMS */}

      {!filteredItems.length && (
        <div className="an-si-status">
          <Package size={24} />

          <span>No items available</span>
        </div>
      )}

      {/* ITEMS LIST */}

      <div className="an-si-list">
        {filteredItems.map((item) => {
          const itemId = getItemKey(item);

          const added =
            addedItems[itemId] || 0;

          const isAdding =
            addingId === itemId;


          return (
            <button
              type="button"
              key={itemId}
              className={`an-si-item ${
                added ? "is-added" : ""
              }`}
              disabled={addingId !== null}
              onClick={(event) =>
                handleAddItem(event, item)
              }
            >
              <span className="an-si-item-info">
                <strong className="an-si-item-name">
                  {item.item_name}
                </strong>

                {item.sector_type && (
                  <small className="an-si-sector">
                    {item.sector_type}
                  </small>
                )}

              </span>

              <span
                className={`an-si-add ${
                  added ? "is-added" : ""
                }`}
              >
                {isAdding ? (
                  <LoaderCircle
                    size={15}
                    className="an-si-spinner"
                  />
                ) : added ? (
                  <>
                    <Check size={14} />
                    {added}
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    Add
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* SUCCESS MESSAGE */}

      {addedCount > 0 && (
        <div
          className="an-si-cart-success"
          role="status"
        >
          <ShoppingCart size={16} />

          <span>
            {addedCount} added from this service
          </span>

          <Check size={15} />
        </div>
      )}
    </div>
  );
}