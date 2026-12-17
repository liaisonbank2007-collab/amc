"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
  LayoutDashboard,
  UserRound,
  FileText,
  CreditCard,
  ShieldCheck,
  Receipt,
  Headphones,
  Wallet,
  Clock3,
  ChevronRight,
  ArrowUpRight,
  ArrowLeft,
  Search,
  Download,
  Eye,
  X,
  Menu,
  RefreshCw,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
  LogOut,
  PackageCheck,
} from "lucide-react";

import {
  getAccountData,
  logoutAccount,
  PREVIEW_MODE,
  getQuotationHistory,
  getQuotationSummary,
  getPaymentSummary,
} from "./accountApi";

import QuotationHistory from "./QuotationHistory";

import "./CustomerDashboard.scss";

const MENU = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "profile", label: "My Profile", icon: UserRound },
  { id: "quotations", label: "Quotation History", icon: FileText },
  { id: "payments", label: "Payment History", icon: CreditCard },
  { id: "contracts", label: "My AMC Services", icon: ShieldCheck },
  { id: "invoices", label: "Invoices & Receipts", icon: Receipt },
  { id: "support", label: "Help & Support", icon: Headphones },
];

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const formatDate = (value) => {
  if (!value) return "—";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function StatusBadge({ status }) {
  const value = String(status || "Unknown");

  const positive = [
    "Active",
    "Paid",
    "Accepted",
    "Verified",
    "Completed",
  ];

  const warning = [
    "Pending",
    "Under Review",
    "Partially Paid",
    "Requested",
    "Pending Verification",
    "Expiring Soon",
  ];

  const negative = [
    "Expired",
    "Rejected",
    "Failed",
    "Cancelled",
    "Suspended",
    "Inactive",
  ];

  const type = positive.includes(value)
    ? "success"
    : warning.includes(value)
      ? "warning"
      : negative.includes(value)
        ? "danger"
        : "neutral";

  return (
    <span className={`cd-status cd-status--${type}`}>
      <span className="cd-status-dot" />
      {value}
    </span>
  );
}

function EmptyState({ message }) {
  return (
    <div className="cd-empty">
      <FileText size={40} strokeWidth={1.3} />
      <h3>No records found</h3>
      <p>{message}</p>
    </div>
  );
}

function SummaryCard({ icon: Icon, label, value, description }) {
  return (
    <div className="cd-summary-card">
      <div className="cd-summary-icon">
        <Icon size={23} />
      </div>

      <p>{label}</p>
      <h2>{value}</h2>
      <span>{description}</span>
    </div>
  );
}

export default function CustomerDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [realQuotations, setRealQuotations] = useState([]);

  const [quotationLoading, setQuotationLoading] =
    useState(true);

  const [quotationError, setQuotationError] =
    useState("");


  // ==========================================
  // REAL PAYMENT SUMMARY STATES
  // ==========================================

  const [paymentSummary, setPaymentSummary] =
    useState(null);

  const [paymentLoading, setPaymentLoading] =
    useState(true);

  const [paymentError, setPaymentError] =
    useState("");

  const [quotationSummary, setQuotationSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState("");

  async function loadQuotationSummary() {
    try {
      setSummaryLoading(true);
      setSummaryError("");
      setQuotationSummary(await getQuotationSummary());
    } catch (err) {
      setQuotationSummary(null);
      setSummaryError(err.message || "Failed to fetch quotation summary.");
    } finally {
      setSummaryLoading(false);
    }
  }


  // ==========================================
  // LOAD REAL PAYMENT SUMMARY
  // ==========================================

  async function loadPaymentSummary() {
    try {
      setPaymentLoading(true);
      setPaymentError("");

      const result = await getPaymentSummary();

      setPaymentSummary(result);

    } catch (err) {
      console.error(
        "[Dashboard] Payment summary error:",
        err.message
      );

      setPaymentSummary(null);

      setPaymentError(
        err.message || "Failed to fetch payment summary."
      );

    } finally {
      setPaymentLoading(false);
    }
  }

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const result = await getAccountData();
      setData(result);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
    loadQuotationHistory();
    loadQuotationSummary();
    loadPaymentSummary();
  }, []);

  useEffect(() => {
    setActiveTab(MENU.some((item) => item.id === requestedTab) ? requestedTab : "dashboard");
    setSearch("");
    setFilter("All");
    setSidebarOpen(false);
  }, [requestedTab]);

  useEffect(() => {
    if (!selected) return;

    function handleEscape(event) {
      if (event.key === "Escape") {
        setSelected(null);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, [selected]);

  function changeTab(tab) {
    if (!MENU.some((item) => item.id === tab)) return;
    setActiveTab(tab);
    setSearch("");
    setFilter("All");
    setSidebarOpen(false);
    router.replace(`/my-account?tab=${tab}`, { scroll: false });
  }


  async function loadQuotationHistory() {
    try {
      console.log(
        "[Dashboard] Loading real quotations"
      );

      setQuotationLoading(true);
      setQuotationError("");

      const result = await getQuotationHistory();

      setRealQuotations(
        Array.isArray(result?.quotations)
          ? result.quotations
          : []
      );

    } catch (err) {
      console.error(
        "[Dashboard] Quotation error:",
        err.message
      );

      setRealQuotations([]);

      setQuotationError(
        err.message || "Failed to fetch quotations."
      );

    } finally {
      setQuotationLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await logoutAccount();
      window.location.href = "/";
    } catch (err) {
      setError(err.message);
    }
  }

  const profile = data?.profile || {};
  const quotations = realQuotations;
  const payments = data?.payments || [];
  const contracts = data?.contracts || [];
  const invoices = data?.invoices || [];

  const summary = useMemo(() => {
    return {
      quotations:
        quotationSummary?.totalQuotations ?? 0,

      totalItems:
        quotationSummary?.totalItems ?? 0,

      totalPaid:
        paymentSummary?.totalPaid ?? 0,

      pendingPayment:
        paymentSummary?.totalUnpaid ?? 0,

      quotationCount:
        paymentSummary?.quotationCount ?? 0,

      totalQuotationAmount:
        paymentSummary?.totalQuotationAmount ?? 0,
    };
  }, [quotationSummary, paymentSummary]);

  function paymentValue(value, isCurrency = true) {
    if (paymentLoading) return "...";

    if (paymentError || !paymentSummary) {
      return "—";
    }

    return isCurrency ? money(value) : value;
  }

  function filterRecords(records) {
    return records.filter((item) => {
      const query = search.toLowerCase().trim();

      const searchable = [
        item.id,
        item.service,
        item.quotationId,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchable.includes(query);

      const matchesStatus =
        filter === "All" ||
        item.status === filter ||
        item.paymentStatus === filter;

      return matchesSearch && matchesStatus;
    });
  }

  function renderToolbar(records) {
    const statuses = [
      ...new Set(
        records
          .flatMap((item) => [
            item.status,
            item.paymentStatus,
          ])
          .filter(Boolean)
      ),
    ];

    return (
      <div className="cd-toolbar">
        <div className="cd-search">
          <Search size={18} />

          <input
            type="search"
            placeholder="Search by ID or service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>

          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
    );
  }

  function renderQuotations(
    records,
    showToolbar = true
  ) {
    return (
      <QuotationHistory
        quotations={records}
        loading={quotationLoading}
        error={quotationError}
        onRefresh={() => {
          loadQuotationHistory();
          loadQuotationSummary();
        }}
        compact={!showToolbar}
        onViewAll={() => changeTab("quotations")}
      />
    );
  }

  // ==========================================
  // RENDER REAL PAYMENT HISTORY
  // ==========================================

  function renderPayments() {
    return (
      <>
        {/* PAYMENT SUMMARY CARDS */}

        <div className="cd-summary-grid cd-summary-grid--two">

          <SummaryCard
            icon={Wallet}
            label="Total Paid"
            value={paymentValue(summary.totalPaid)}
            description="Successful payments"
          />

          <SummaryCard
            icon={Clock3}
            label="Pending Payments"
            value={paymentValue(summary.pendingPayment)}
            description="Awaiting payment"
          />

          <SummaryCard
            icon={FileText}
            label="Total Quotations"
            value={paymentValue(
              summary.quotationCount,
              false
            )}
            description="All quotation requests"
          />

          <SummaryCard
            icon={Receipt}
            label="Total Quotation Amount"
            value={paymentValue(
              summary.totalQuotationAmount
            )}
            description="Total quotation value"
          />

        </div>

        {/* PAYMENT API ERROR */}

        {paymentError && (
          <div
            className="cd-error-notice"
            role="alert"
          >
            <p>{paymentError}</p>

            <button
              type="button"
              className="cd-text-button"
              onClick={loadPaymentSummary}
            >
              <RefreshCw size={16} />
              Retry
            </button>
          </div>
        )}

        {/* PAYMENT HISTORY PANEL */}

        <div className="cd-panel">

          <div className="cd-panel-heading">
            <div>
              <h2>Payment History</h2>

              <p>
                View your AMC payment information.
              </p>
            </div>

            <button
              type="button"
              className="cd-refresh-button"
              onClick={loadPaymentSummary}
              disabled={paymentLoading}
            >
              <RefreshCw
                size={17}
                className={
                  paymentLoading ? "cd-spinner" : ""
                }
              />

              Refresh
            </button>
          </div>

          {/* LOADING STATE */}

          {paymentLoading ? (
            <div className="cd-loading">
              <RefreshCw
                className="cd-spinner"
                size={28}
              />

              <h3>Loading payment information...</h3>
            </div>

          ) : paymentError ? (

            <div className="cd-empty">
              <AlertCircle size={40} />

              <h3>Unable to load payments</h3>

              <p>{paymentError}</p>
            </div>

          ) : paymentSummary ? (

            <div className="cd-table-scroll">

              <table className="cd-table">

                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td>
                      <strong>Total Quotation Amount</strong>
                      <small>
                        Across all AMC quotations
                      </small>
                    </td>

                    <td className="cd-amount">
                      {money(
                        paymentSummary.totalQuotationAmount
                      )}
                    </td>

                    <td>—</td>
                  </tr>

                  <tr>
                    <td>
                      <strong>Total Paid Amount</strong>
                      <small>
                        Successful payments
                      </small>
                    </td>

                    <td className="cd-amount">
                      {money(paymentSummary.totalPaid)}
                    </td>

                    <td>
                      {paymentSummary.totalPaid > 0 ? (
                        <StatusBadge status="Paid" />
                      ) : (
                        <span className="cd-muted">
                          No payments
                        </span>
                      )}
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <strong>Pending Payment Amount</strong>

                      <small>
                        Outstanding payment amount
                      </small>
                    </td>

                    <td className="cd-amount">
                      {money(paymentSummary.totalUnpaid)}
                    </td>

                    <td>
                      {paymentSummary.totalUnpaid > 0 ? (
                        <StatusBadge status="Pending" />
                      ) : (
                        <span className="cd-muted">
                          No pending amount
                        </span>
                      )}
                    </td>
                  </tr>

                </tbody>

              </table>

              <p className="cd-muted">
                Individual transaction details are
                currently unavailable.
              </p>

            </div>

          ) : (

            <EmptyState
              message="Payment information is unavailable."
            />

          )}

        </div>
      </>
    );
  }
  // ==========================================
  // RENDER REAL CUSTOMER PROFILE
  // ==========================================

  function renderProfile() {
    const fields = [
      ["Customer ID", profile.id],
      ["First Name", profile.firstName],
      ["Last Name", profile.lastName],
      ["Full Name", profile.name],
      ["Email Address", profile.email],
      ["Mobile Number", profile.phone],
      ["Location", profile.location],
    ];

    return (
      <div className="cd-panel">

        {/* PROFILE HEADING */}

        <div className="cd-panel-heading">
          <div>
            <h2>Personal Information</h2>

            <p>
              View your registered customer details.
            </p>
          </div>

          <StatusBadge status={profile.status} />
        </div>

        {/* PROFILE BANNER */}

        <div className="cd-profile-banner">

          <div className="cd-avatar cd-avatar--large">
            {profile.name ? (
              profile.name.charAt(0).toUpperCase()
            ) : (
              <UserRound size={35} />
            )}
          </div>

          <div>
            <h2>{profile.name || "Customer"}</h2>

            <p>{profile.email || "—"}</p>

            {profile.verification && (
              <StatusBadge
                status={profile.verification}
              />
            )}
          </div>

        </div>

        {/* PROFILE INFORMATION */}

        <div className="cd-profile-grid">

          {fields.map(([label, value]) => (
            <div
              className="cd-field"
              key={label}
            >
              <label>{label}</label>

              <strong>{(value ?? "") || "—"}</strong>
            </div>
          ))}

          {/* ACCOUNT STATUS */}

          <div className="cd-field">
            <label>Account Status</label>

            <StatusBadge status={profile.status} />
          </div>

        </div>

      </div>
    );
  }

  function renderContracts() {
    return (
      <div className="cd-panel">
        <div className="cd-panel-heading">
          <div>
            <h2>My AMC Services</h2>
            <p>Track your contracts and service visits.</p>
          </div>
        </div>

        {!contracts.length ? (
          <EmptyState message="You do not have any AMC contracts." />
        ) : (
          <div className="cd-contract-grid">
            {contracts.map((item) => {
              const progress = Math.min(
                100,
                Math.max(
                  0,
                  item.totalVisits
                    ? (item.completedVisits / item.totalVisits) * 100
                    : 0
                )
              );

              return (
                <div className="cd-contract-card" key={item.id}>
                  <div className="cd-contract-top">
                    <div className="cd-summary-icon">
                      <ShieldCheck size={25} />
                    </div>

                    <StatusBadge status={item.status} />
                  </div>

                  <h3>{item.service}</h3>
                  <p>{item.id}</p>

                  <div className="cd-contract-dates">
                    <div>
                      <CalendarDays size={17} />
                      <span>
                        <small>Start Date</small>
                        {formatDate(item.startDate)}
                      </span>
                    </div>

                    <div>
                      <CalendarDays size={17} />
                      <span>
                        <small>Expiry Date</small>
                        {formatDate(item.endDate)}
                      </span>
                    </div>
                  </div>

                  <div className="cd-progress-heading">
                    <strong>Service Visits</strong>
                    <span>
                      {item.completedVisits}/{item.totalVisits}
                    </span>
                  </div>

                  <div className="cd-progress">
                    <div style={{ width: `${progress}%` }} />
                  </div>

                  <p className="cd-progress-caption">
                    {Math.max(
                      0,
                      item.totalVisits - item.completedVisits
                    )}{" "}
                    visits remaining
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  function renderInvoices() {
    const records = filterRecords(invoices);

    return (
      <div className="cd-panel">
        <div className="cd-panel-heading">
          <div>
            <h2>Invoices & Receipts</h2>
            <p>Access your AMC billing documents.</p>
          </div>
        </div>

        {renderToolbar(invoices)}

        {!records.length ? (
          <EmptyState message="No invoices available." />
        ) : (
          <div className="cd-table-scroll">
            <table className="cd-table">
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Download</th>
                </tr>
              </thead>

              <tbody>
                {records.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.id}</strong>
                      <small>{item.service}</small>
                    </td>

                    <td>{formatDate(item.date)}</td>
                    <td className="cd-amount">
                      {money(item.amount)}
                    </td>

                    <td>
                      <StatusBadge status={item.status} />
                    </td>

                    <td>
                      {item.downloadUrl ? (
                        <a
                          href={item.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cd-icon-button"
                          title="Download invoice"
                        >
                          <Download size={18} />
                        </a>
                      ) : (
                        <span className="cd-muted">
                          Not available
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  function renderDashboard() {
    return (
      <>
        <div className="cd-welcome">
          <div className="cd-welcome-content">
            <span className="cd-eyebrow">
              LIAISON BANK AMC
            </span>

            <h1>
              Welcome back,{" "}
              {profile.firstName ||
                profile.name?.split(" ")[0] ||
                "Customer"}!
            </h1>

            <p>
              Manage your maintenance services, quotations,
              payments and contracts in one place.
            </p>

            <button
              className="cd-primary-button"
              onClick={() => changeTab("quotations")}
            >
              View My Quotations
              <ArrowUpRight size={18} />
            </button>
          </div>

          <div className="cd-welcome-art">
            <ShieldCheck size={145} strokeWidth={0.7} />
          </div>
        </div>

        <div className="cd-summary-grid">
          <SummaryCard
            icon={FileText}
            label="Total Quotations"
            value={summaryLoading ? "..." : summaryError ? "—" : summary.quotations}
            description="All quotation requests"
          />
          <SummaryCard
            icon={PackageCheck}
            label="Total AMC Services"
            value={summaryLoading ? "..." : summaryError ? "—" : summary.totalItems}
            description="Items across all quotations"
          />

          <SummaryCard
            icon={Wallet}
            label="Total Paid"
            value={paymentValue(summary.totalPaid)}
            description="Successful transactions"
          />

          <SummaryCard
            icon={Clock3}
            label="Pending Payments"
            value={paymentValue(summary.pendingPayment)}
            description="Awaiting payment"
          />
        </div>

        {summaryError && (
          <div className="cd-error-notice" role="alert">
            <p>{summaryError}</p>
            <button type="button" className="cd-text-button" onClick={loadQuotationSummary}>
              <RefreshCw size={16} /> Retry
            </button>
          </div>
        )}

        <div className="cd-account-strip">
          <div className="cd-account-strip-icon">
            <CheckCircle2 size={24} />
          </div>

          <div>
            <h3>Account Status</h3>
            <p>Manage your customer account information.</p>
          </div>

          <StatusBadge status={profile.status} />

          <button
            className="cd-text-button"
            onClick={() => changeTab("profile")}
          >
            View Profile <ChevronRight size={16} />
          </button>
        </div>

        {renderQuotations(quotations, false)}
        <div className="cd-quick-grid">
          {[
            {
              icon: CreditCard,
              title: "Payment History",
              text: "Track your AMC transactions.",
              tab: "payments",
            },
            {
              icon: PackageCheck,
              title: "My AMC Services",
              text: "Manage your service contracts.",
              tab: "contracts",
            },
            {
              icon: Receipt,
              title: "Invoices & Receipts",
              text: "Access your billing documents.",
              tab: "invoices",
            },
          ].map(({ icon: Icon, title, text, tab }) => (
            <button
              key={tab}
              className="cd-quick-card"
              onClick={() => changeTab(tab)}
            >
              <div className="cd-summary-icon">
                <Icon size={23} />
              </div>

              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>

              <ChevronRight size={20} />
            </button>
          ))}
        </div>
      </>
    );
  }

  if (loading) {
    return (
      <div className="cd-loading">
        <RefreshCw className="cd-spinner" size={32} />
        <h3>Loading your account...</h3>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="cd-loading">
        <AlertCircle size={36} />
        <h3>{error}</h3>

        <button
          className="cd-primary-button"
          onClick={loadData}
        >
          Try Again
        </button>

        <Link href="/">Return to Home</Link>
      </div>
    );
  }

  return (
    <section className="cd-root">
      <div className="cd-container">
        <div className="cd-breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          <span>My Account</span>
          <ChevronRight size={14} />

          <strong>
            {MENU.find((item) => item.id === activeTab)?.label}
          </strong>
        </div>

        {PREVIEW_MODE && (
          <div className="cd-preview-notice">
            Preview Mode — Quotation history, quotation
            summary and payment summary are live.
            Other sections may contain sample data.
          </div>
        )}

        {error && (
          <div className="cd-error-notice" role="alert">
            {error}
          </div>
        )}

        <button
          className="cd-mobile-menu"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <Menu size={21} />
          Account Menu
        </button>

        <div className="cd-layout">
          <aside
            className={`cd-sidebar ${sidebarOpen ? "cd-sidebar--open" : ""
              }`}
          >
            <div className="cd-sidebar-profile">

              <div className="cd-avatar">
                {profile.name?.charAt(0).toUpperCase() || "U"}
              </div>

              <div className="cd-sidebar-user">

                <h3>{profile.name || "Customer"}</h3>

                <p>Customer ID: {profile.id ?? "—"}</p>

                <StatusBadge status={profile.status} />

              </div>

            </div>

            <div className="cd-sidebar-label">
              CUSTOMER PORTAL
            </div>

            <nav className="cd-navigation">
              {MENU.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  className={`cd-nav-item ${activeTab === id ? "is-active" : ""
                    }`}
                  onClick={() => changeTab(id)}
                  aria-current={
                    activeTab === id ? "page" : undefined
                  }
                >
                  <Icon size={20} strokeWidth={1.8} />
                  <span>{label}</span>
                  <ChevronRight size={15} />
                </button>
              ))}
            </nav>

            <div className="cd-sidebar-bottom">
              <Link href="/" className="cd-back-home">
                <ArrowLeft size={17} />
                Back to Website
              </Link>

              <button
                className="cd-logout"
                onClick={handleLogout}
              >
                <LogOut size={19} />
                Sign Out
              </button>
            </div>
          </aside>

          <main className="cd-main">
            <div className="cd-page-heading">
              <div>
                <h1>
                  {MENU.find(
                    (item) => item.id === activeTab
                  )?.label}
                </h1>

                <p>Your AMC customer account</p>
              </div>

              <button
                className="cd-refresh-button"
                onClick={() => {
                  loadData();
                  loadQuotationHistory();
                  loadQuotationSummary();
                  loadPaymentSummary();
                }}
              >
                <RefreshCw size={17} />
                Refresh
              </button>
            </div>

            {activeTab === "dashboard" && renderDashboard()}

            {activeTab === "profile" && renderProfile()}

            {activeTab === "quotations" &&
              renderQuotations(quotations)}

            {activeTab === "payments" && renderPayments()}

            {activeTab === "contracts" && renderContracts()}

            {activeTab === "invoices" && renderInvoices()}

            {activeTab === "support" && (
              <div className="cd-panel">
                <div className="cd-support">
                  <div className="cd-summary-icon">
                    <Headphones size={30} />
                  </div>

                  <h2>How can we help you?</h2>

                  <p>
                    Contact our AMC team for quotation,
                    payment and maintenance service enquiries.
                  </p>

                  <Link
                    href="/contact"
                    className="cd-primary-button"
                  >
                    Contact Support
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {selected && (
        <div
          className="cd-modal-overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="cd-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.type} details`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cd-modal-heading">
              <div>
                <h2>{selected.type} Details</h2>
                <p>{selected.id}</p>
              </div>

              <button
                autoFocus
                className="cd-icon-button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
              >
                <X size={22} />
              </button>
            </div>

            <div className="cd-modal-body">
              <div className="cd-modal-amount">
                <span>Total Amount</span>
                <h2>{money(selected.amount)}</h2>
              </div>

              <div className="cd-detail-row">
                <span>Reference ID</span>
                <strong>{selected.id}</strong>
              </div>

              <div className="cd-detail-row">
                <span>Service</span>
                <strong>{selected.service}</strong>
              </div>

              <div className="cd-detail-row">
                <span>Date</span>
                <strong>{formatDate(selected.date)}</strong>
              </div>

              <div className="cd-detail-row">
                <span>Status</span>
                <StatusBadge status={selected.status} />
              </div>

              {selected.paymentStatus && (
                <div className="cd-detail-row">
                  <span>Payment Status</span>
                  <StatusBadge status={selected.paymentStatus} />
                </div>
              )}

              {selected.quotationId && (
                <div className="cd-detail-row">
                  <span>Quotation ID</span>
                  <strong>{selected.quotationId}</strong>
                </div>
              )}

              {selected.method && (
                <div className="cd-detail-row">
                  <span>Payment Method</span>
                  <strong>{selected.method}</strong>
                </div>
              )}
            </div>

            <div className="cd-modal-footer">
              <button
                className="cd-primary-button"
                onClick={() => setSelected(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}