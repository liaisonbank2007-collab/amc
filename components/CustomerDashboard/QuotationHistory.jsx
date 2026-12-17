"use client";

import { useMemo, useState, useEffect } from "react";

import {
  FileText,
  Search,
  Download,
  Eye,
  X,
  RefreshCw,
  AlertCircle,
  IndianRupee,
  ShoppingBag,
} from "lucide-react";

import "./QuotationHistory.scss";

const formatMoney = (amount, currency = "INR") =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
};

// Only accept PDF links from the expected Frappe server.

function getSafePdfUrl(value) {
  try {
    const url = new URL(value);

    if (
      url.origin === "https://liaisonbank.frappe.cloud" &&
      url.pathname ===
        "/api/method/frappe.utils.print_format.download_pdf"
    ) {
      return url.href;
    }
  } catch {
    return null;
  }

  return null;
}

function formatApprovalStatus(status) {
  const value = String(status || "").trim();

  if (!value) return "—";
  if (/^pending\b/i.test(value)) return "Pending";

  return value;
}

function StatusBadge({ status }) {
  const value = status || "Unknown";

  const positive = [
    "Ordered",
    "Accepted",
    "Submitted",
    "Completed",
  ];

  const negative = [
    "Expired",
    "Cancelled",
    "Lost",
    "Rejected",
  ];

  const type = positive.includes(value)
    ? "success"
    : negative.includes(value)
    ? "danger"
    : "warning";

  return (
    <span className={`qh-status qh-status--${type}`}>
      <i />
      {value}
    </span>
  );
}

export default function QuotationHistory({
  quotations = [],
  loading = false,
  error = "",
  onRefresh,
  compact = false,
  onViewAll,
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selected, setSelected] = useState(null);

  // ==========================================
  // MODAL ESCAPE HANDLER
  // ==========================================

  useEffect(() => {
    if (!selected) return;

    function handleEscape(event) {
      if (event.key === "Escape") {
        setSelected(null);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [selected]);

  // ==========================================
  // SUMMARY
  // ==========================================

  const summary = useMemo(() => {
    return {
      total: quotations.length,

      amount: quotations.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
      ),

      ordered: quotations.filter(
        (item) => item.status === "Ordered"
      ).length,
    };
  }, [quotations]);

  const statuses = useMemo(
    () => [
      ...new Set(
        quotations
          .map((item) => item.status)
          .filter(Boolean)
      ),
    ],
    [quotations]
  );

  // ==========================================
  // SEARCH AND FILTER
  // ==========================================

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    const records = [...quotations].sort(
      (a, b) =>
        String(b.creation || b.date || "").localeCompare(
          String(a.creation || a.date || "")
        )
    );

    if (compact) {
      return records.slice(0, 5);
    }

    return records.filter((item) => {
      const searchable = [
        item.id,
        item.customerName,
        item.partyName,
        item.company,
        item.status,
        item.workflowState,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchable.includes(query);

      const matchesStatus =
        status === "All" || item.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [quotations, search, status, compact]);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="qh-root">
        <div className="qh-empty">
          <RefreshCw
            size={32}
            className="qh-spinner"
          />

          <h3>Loading quotation history...</h3>

          <p>Fetching your quotations from our system.</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="qh-root">
        <div className="qh-empty">
          <AlertCircle size={36} />

          <h3>Unable to load quotations</h3>

          <p>{error}</p>

          <button
            type="button"
            className="qh-primary"
            onClick={onRefresh}
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="qh-root">
      {/* SUMMARY CARDS */}

      {!compact && (
        <div className="qh-summary">
          {[
            {
              icon: FileText,
              label: "Total Quotations",
              value: summary.total,
            },
            {
              icon: IndianRupee,
              label: "Total Quotation Value",
              value: formatMoney(summary.amount),
            },
            {
              icon: ShoppingBag,
              label: "Ordered Quotations",
              value: summary.ordered,
            },
          ].map(({ icon: Icon, label, value }) => (
            <div className="qh-summary-card" key={label}>
              <div className="qh-summary-icon">
                <Icon size={23} />
              </div>

              <div>
                <p>{label}</p>
                <h3>{value}</h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* QUOTATION HISTORY PANEL */}

      <div className="qh-panel">
        <div className="qh-heading">
          <div>
            <h2>
              {compact
                ? "Recent Quotations"
                : "Quotation History"}
            </h2>

            <p>Track and manage your AMC quotations.</p>
          </div>

          {compact ? (
            <button
              type="button"
              className="qh-outline"
              onClick={onViewAll}
            >
              View All
            </button>
          ) : (
            <button
              type="button"
              className="qh-outline"
              onClick={onRefresh}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          )}
        </div>

        {/* SEARCH AND FILTER */}

        {!compact && (
          <div className="qh-toolbar">
            <div className="qh-search">
              <Search size={19} />

              <input
                type="search"
                placeholder="Search quotation ID, customer..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />
            </div>

            <select
              value={status}
              aria-label="Quotation status"
              onChange={(e) =>
                setStatus(e.target.value)
              }
            >
              <option value="All">All Statuses</option>

              {statuses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* REAL QUOTATION RECORDS */}

        {!filtered.length ? (
          <div className="qh-empty">
            <FileText size={45} strokeWidth={1.3} />

            <h3>No quotations found</h3>

            <p>
              {quotations.length
                ? "No quotations match your search."
                : "Your AMC quotations will appear here."}
            </p>
          </div>
        ) : (
          <div className="qh-table-scroll">
            <table className="qh-table">
              <thead>
                <tr>
                  <th>Quotation ID</th>
                  <th>Quotation Date</th>
                  <th>Valid Until</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Approval Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((item) => {
                  const pdfUrl = getSafePdfUrl(
                    item.pdfUrl
                  );

                  return (
                    <tr key={item.id}>
                      <td>
                        <div className="qh-quotation-id">
                          <div className="qh-file-icon">
                            <FileText size={20} />
                          </div>

                          <div>
                            <strong>{item.id}</strong>

                            <small>
                              {item.customerName ||
                                item.partyName ||
                                "—"}
                            </small>
                          </div>
                        </div>
                      </td>

                      <td>{formatDate(item.date)}</td>

                      <td>
                        {formatDate(item.validTill)}
                      </td>

                      <td className="qh-amount">
                        {formatMoney(
                          item.amount,
                          item.currency
                        )}
                      </td>

                      <td>
                        <StatusBadge status={item.status} />
                      </td>

                      <td>
                        <span className="qh-workflow">
                          {formatApprovalStatus(item.workflowState)}
                        </span>
                      </td>

                      <td>
                        <div className="qh-actions">
                          <button
                            type="button"
                            className="qh-icon-button"
                            title="View quotation details"
                            aria-label="View quotation details"
                            onClick={() =>
                              setSelected(item)
                            }
                          >
                            <Eye size={18} />
                          </button>

                          {pdfUrl && (
                            <a
                              href={pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="qh-icon-button qh-download"
                              title="Download quotation PDF"
                              aria-label="Download quotation PDF"
                            >
                              <Download size={18} />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="qh-table-footer">
          Showing {filtered.length} of {quotations.length}{" "}
          quotations
        </div>
      </div>

      {/* QUOTATION DETAILS MODAL */}

      {selected && (
        <div
          className="qh-modal-overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="qh-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Quotation details"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="qh-modal-heading">
              <div>
                <h2>Quotation Details</h2>
                <p>{selected.id}</p>
              </div>

              <button
                type="button"
                autoFocus
                className="qh-icon-button"
                aria-label="Close quotation details"
                onClick={() => setSelected(null)}
              >
                <X size={23} />
              </button>
            </div>

            <div className="qh-modal-body">
              <div className="qh-modal-amount">
                <span>Total Quotation Amount</span>

                <h2>
                  {formatMoney(
                    selected.amount,
                    selected.currency
                  )}
                </h2>

                <StatusBadge status={selected.status} />
              </div>

              <div className="qh-details">
                {[
                  ["Quotation ID", selected.id],
                  ["Customer Name", selected.customerName],
                  ["Party Name", selected.partyName],
                  ["Quotation To", selected.quotationTo],
                  ["Company", selected.company],
                  [
                    "Quotation Date",
                    formatDate(selected.date),
                  ],
                  [
                    "Valid Until",
                    formatDate(selected.validTill),
                  ],
                  ["Currency", selected.currency],
                  ["Approval Status", formatApprovalStatus(selected.workflowState)],
                ].map(([label, value]) => (
                  <div
                    className="qh-detail-row"
                    key={label}
                  >
                    <span>{label}</span>

                    <strong>{value || "—"}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="qh-modal-footer">
              <button
                type="button"
                className="qh-outline"
                onClick={() => setSelected(null)}
              >
                Close
              </button>

              {getSafePdfUrl(selected.pdfUrl) && (
                <a
                  className="qh-primary"
                  href={getSafePdfUrl(selected.pdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download size={18} />
                  Download Quotation
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}