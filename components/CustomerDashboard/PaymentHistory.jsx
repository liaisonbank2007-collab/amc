"use client";

import { Fragment, useMemo, useState } from "react";

import {
  CreditCard,
  Wallet,
  Receipt,
  RefreshCw,
  Search,
  Eye,
  ChevronUp,
  AlertCircle,
  FileText,
  CheckCircle2,
} from "lucide-react";

import "./PaymentHistory.scss";

// ==========================================
// FORMAT CURRENCY
// ==========================================

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

// ==========================================
// FORMAT DATE
// ==========================================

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

// ==========================================
// PAYMENT STATUS
// ==========================================

function PaymentStatus({ status }) {
  const value = status || "Unknown";

  const type = [
    "Submitted",
    "Paid",
    "Completed",
  ].includes(value)
    ? "success"
    : ["Pending", "Draft"].includes(value)
    ? "warning"
    : ["Cancelled", "Failed", "Rejected"].includes(value)
    ? "danger"
    : "neutral";

  return (
    <span className={`ph-status ph-status--${type}`}>
      <span />
      {value}
    </span>
  );
}

// ==========================================
// PAYMENT HISTORY COMPONENT
// ==========================================

export default function PaymentHistory({
  history,
  loading = false,
  error = "",
  onRefresh,
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  const payments = history?.payments || [];

  // ==========================================
  // FILTER STATUS OPTIONS
  // ==========================================

  const statuses = useMemo(() => {
    return [
      ...new Set(
        payments.map((item) => item.status).filter(Boolean)
      ),
    ];
  }, [payments]);

  // ==========================================
  // SEARCH AND FILTER PAYMENTS
  // ==========================================

  const filteredPayments = useMemo(() => {
    const query = search.toLowerCase().trim();

    return payments.filter((item) => {
      const searchable = [
        item.id,
        item.customer,
        item.customerName,
        item.referenceNo,
        item.company,
        item.method,
        item.amount,
        item.date,
        ...(item.references || []).map(
          (reference) => reference.name
        ),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchable.includes(query);

      const matchesStatus =
        status === "All" || item.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [payments, search, status]);

  // ==========================================
  // EXPAND PAYMENT DETAILS
  // ==========================================

  function toggleDetails(id) {
    setExpandedId((previous) =>
      previous === id ? null : id
    );
  }

  return (
    <section className="ph-root">

      {/* =====================================
          PAYMENT HISTORY SUMMARY
      ====================================== */}

      <div className="ph-summary-grid">

        <div className="ph-summary-card">
          <div className="ph-summary-icon">
            <Wallet size={24} />
          </div>

          <div>
            <span>Total Paid Amount</span>

            <h2>
              {loading
                ? "..."
                : error || !history
                ? "—"
                : money(history.totalPaid)}
            </h2>

            <small>All recorded payments</small>
          </div>
        </div>

        <div className="ph-summary-card">
          <div className="ph-summary-icon">
            <Receipt size={24} />
          </div>

          <div>
            <span>Total Transactions</span>

            <h2>
              {loading
                ? "..."
                : error || !history
                ? "—"
                : history.totalCount}
            </h2>

            <small>Payment history records</small>
          </div>
        </div>

      </div>

      {/* =====================================
          PAYMENT HISTORY PANEL
      ====================================== */}

      <div className="ph-panel">

        <div className="ph-panel-heading">
          <div>
            <span className="ph-eyebrow">
              TRANSACTION RECORDS
            </span>

            <h2>Payment History</h2>

            <p>
              View and track your AMC payment transactions.
            </p>
          </div>

          <button
            type="button"
            className="ph-refresh"
            onClick={onRefresh}
            disabled={loading}
          >
            <RefreshCw
              size={17}
              className={loading ? "ph-spinner" : ""}
            />

            Refresh
          </button>
        </div>

        {/* =====================================
            CUSTOMER INFORMATION
        ====================================== */}

        {!loading && !error && history?.customer && (
          <div className="ph-customer-strip">

            <div className="ph-customer-icon">
              <CheckCircle2 size={22} />
            </div>

            <div>
              <small>Registered Customer</small>

              <strong>
                {history.customerDetails?.customer_name ||
                  history.customer}
              </strong>
            </div>

            <div className="ph-customer-id">
              <small>AMC User ID</small>
              <strong>{history.userId || "—"}</strong>
            </div>

          </div>
        )}

        {/* =====================================
            SEARCH AND FILTER
        ====================================== */}

        <div className="ph-toolbar">

          <div className="ph-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search payment ID, sales order..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </div>

          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value)
            }
            aria-label="Filter payment status"
          >
            <option value="All">All Statuses</option>

            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

        </div>

        {/* =====================================
            LOADING STATE
        ====================================== */}

        {loading ? (

          <div className="ph-empty">
            <RefreshCw
              size={32}
              className="ph-spinner"
            />

            <h3>Loading payment history...</h3>

            <p>Please wait while we fetch your payments.</p>
          </div>

        ) : error ? (

          /* ERROR STATE */

          <div className="ph-empty ph-error">

            <AlertCircle size={38} />

            <h3>Unable to load payment history</h3>

            <p>{error}</p>

            <button
              type="button"
              className="ph-primary-button"
              onClick={onRefresh}
            >
              <RefreshCw size={16} />
              Try Again
            </button>

          </div>

        ) : !filteredPayments.length ? (

          /* EMPTY STATE */

          <div className="ph-empty">

            <FileText size={42} strokeWidth={1.4} />

            <h3>No payment records found</h3>

            <p>
              {search || status !== "All"
                ? "Try changing your search or filter."
                : "Your payment transactions will appear here."}
            </p>

          </div>

        ) : (

          /* =====================================
              PAYMENT HISTORY TABLE
          ====================================== */

          <div className="ph-table-scroll">

            <table className="ph-table">

              <thead>
                <tr>
                  <th>Payment Entry</th>
                  <th>Payment Date</th>
                  <th>Sales Order</th>
                  <th>Payment Method</th>
                  <th>Paid Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredPayments.map((item) => {

                  const isExpanded =
                    expandedId === item.id;

                  return (
                    <Fragment key={item.id}>

                      <tr>

                        <td>
                          <div className="ph-payment-entry">

                            <div className="ph-entry-icon">
                              <CreditCard size={19} />
                            </div>

                            <div>
                              <strong>{item.id}</strong>

                              <small>
                                {item.customerName ||
                                  item.customer ||
                                  "—"}
                              </small>
                            </div>

                          </div>
                        </td>

                        <td>
                          {formatDate(item.date)}
                        </td>

                        <td>
                          <strong className="ph-reference">
                            {item.referenceNo || "—"}
                          </strong>
                        </td>

                        <td>
                          {item.method || "Not specified"}
                        </td>

                        <td>
                          <strong className="ph-amount">
                            {money(item.amount)}
                          </strong>
                        </td>

                        <td>
                          <PaymentStatus
                            status={item.status}
                          />
                        </td>

                        <td>
                          <button
                            type="button"
                            className="ph-view-button"
                            onClick={() =>
                              toggleDetails(item.id)
                            }
                            aria-expanded={isExpanded}
                          >
                            {isExpanded ? (
                              <ChevronUp size={17} />
                            ) : (
                              <Eye size={17} />
                            )}

                            {isExpanded ? "Hide" : "View"}
                          </button>
                        </td>

                      </tr>

                      {/* =========================
                          EXPANDED PAYMENT DETAILS
                      ========================== */}

                      {isExpanded && (

                        <tr className="ph-expanded-row">

                          <td colSpan={7}>

                            <div className="ph-details">

                              <div className="ph-details-heading">
                                <div>
                                  <h3>Payment Details</h3>
                                  <p>{item.id}</p>
                                </div>

                                <PaymentStatus
                                  status={item.status}
                                />
                              </div>

                              <div className="ph-details-grid">

                                {[
                                  [
                                    "Customer Name",
                                    item.customerName ||
                                      item.customer,
                                  ],
                                  [
                                    "Company",
                                    item.company,
                                  ],
                                  [
                                    "Payment Date",
                                    formatDate(item.date),
                                  ],
                                  [
                                    "Payment Method",
                                    item.method,
                                  ],
                                  [
                                    "Reference Number",
                                    item.referenceNo,
                                  ],
                                  [
                                    "Reference Date",
                                    formatDate(
                                      item.referenceDate
                                    ),
                                  ],
                                ].map(([label, value]) => (

                                  <div
                                    className="ph-detail-field"
                                    key={label}
                                  >
                                    <span>{label}</span>

                                    <strong>
                                      {value || "—"}
                                    </strong>
                                  </div>

                                ))}

                              </div>

                              {/* SALES ORDER REFERENCES */}

                              <div className="ph-reference-section">

                                <h3>
                                  <FileText size={19} />
                                  Payment References
                                </h3>

                                {!item.references?.length ? (

                                  <p className="ph-muted">
                                    No reference details available.
                                  </p>

                                ) : (

                                  item.references.map(
                                    (reference, index) => (

                                      <div
                                        className="ph-reference-card"
                                        key={`${reference.name}-${index}`}
                                      >

                                        <div className="ph-reference-heading">

                                          <div>
                                            <small>
                                              {reference.type}
                                            </small>

                                            <h4>
                                              {reference.name}
                                            </h4>
                                          </div>

                                          <FileText size={23} />

                                        </div>

                                        <div className="ph-reference-grid">

                                          <div>
                                            <span>
                                              Grand Total
                                            </span>

                                            <strong>
                                              {money(
                                                reference.grandTotal
                                              )}
                                            </strong>
                                          </div>

                                          <div>
                                            <span>
                                              Allocated Amount
                                            </span>

                                            <strong className="ph-success-text">
                                              {money(
                                                reference.allocatedAmount
                                              )}
                                            </strong>
                                          </div>

                                          <div>
                                            <span>
                                              Outstanding Amount
                                            </span>

                                            <strong className="ph-orange-text">
                                              {money(
                                                reference.outstandingAmount
                                              )}
                                            </strong>
                                          </div>

                                        </div>

                                      </div>

                                    )
                                  )

                                )}

                              </div>

                            </div>

                          </td>

                        </tr>

                      )}

                    </Fragment>
                  );
                })}

              </tbody>

            </table>

          </div>

        )}

        {/* =====================================
            TABLE FOOTER
        ====================================== */}

        {!loading && !error && history && (

          <div className="ph-footer">

            <span>
              Showing {filteredPayments.length} of{" "}
              {history.totalCount} payment records
            </span>

            <div>
              <span>Displayed Total:</span>

              <strong>
                {money(
                  filteredPayments.reduce(
                    (total, item) =>
                      total + Number(item.amount || 0),
                    0
                  )
                )}
              </strong>
            </div>

          </div>

        )}

      </div>

    </section>
  );
}