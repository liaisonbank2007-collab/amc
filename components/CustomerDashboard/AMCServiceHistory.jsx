"use client";

import { useMemo, useState } from "react";

import {
  ShieldCheck,
  Layers,
  CalendarDays,
  CheckCircle2,
  Clock3,
  RefreshCw,
  Search,
  Droplets,
  Flame,
  Zap,
  FileCheck2,
  Wind,
  AlertCircle,
  PackageCheck,
  ClipboardList,
} from "lucide-react";

import "./AMCServiceHistory.scss";

// ==========================================
// SERVICE ICON
// ==========================================

function getServiceIcon(type) {
  const value = String(type || "").toLowerCase();

  if (value.includes("water")) return Droplets;
  if (value.includes("fire")) return Flame;
  if (value.includes("electric")) return Zap;
  if (value.includes("license")) return FileCheck2;
  if (value.includes("png")) return Wind;

  return ShieldCheck;
}

// ==========================================
// PROGRESS CALCULATION
// ==========================================

function getProgress(completed, total) {
  if (!total) return 0;

  return Math.min(
    100,
    Math.max(0, (completed / total) * 100)
  );
}

// ==========================================
// STATUS BADGE
// ==========================================

function VisitStatus({ status }) {
  const value = status || "Unknown";

  const type =
    value === "Completed"
      ? "success"
      : value === "Partially Completed"
      ? "warning"
      : value === "Assigned"
      ? "assigned"
      : ["Cancelled", "Rejected"].includes(value)
      ? "danger"
      : "neutral";

  return (
    <span className={`ash-status ash-status--${type}`}>
      <span className="ash-status-dot" />
      {value}
    </span>
  );
}

// ==========================================
// SUMMARY CARD
// ==========================================

function SummaryCard({
  icon: Icon,
  label,
  value,
  description,
  type = "orange",
}) {
  return (
    <div className={`ash-summary-card ash-summary-card--${type}`}>

      <div className="ash-summary-icon">
        <Icon size={24} strokeWidth={1.8} />
      </div>

      <div className="ash-summary-content">
        <span>{label}</span>
        <h2>{value}</h2>
        <small>{description}</small>
      </div>

    </div>
  );
}

// ==========================================
// INDIVIDUAL AMC SERVICE CARD
// ==========================================

function ServiceCard({ service }) {
  const Icon = getServiceIcon(service.amcType);

  const progress = getProgress(
    service.completedVisits,
    service.totalVisits
  );

  return (
    <article className="ash-service-card">

      {/* SERVICE HEADER */}

      <div className="ash-service-top">

        <div className="ash-service-icon">
          <Icon size={27} strokeWidth={1.7} />
        </div>

        <VisitStatus status={service.status} />

      </div>

      {/* SERVICE INFORMATION */}

      <div className="ash-service-info">

        <span className="ash-category">
          {service.amcType}
        </span>

        <h3>{service.itemCode || service.amcType}</h3>

        <p>{service.amcSubType || "AMC Maintenance Service"}</p>

      </div>

      {/* SERVICE COORDINATOR */}

      <div className="ash-coordinator">

        <ClipboardList size={17} />

        <div>
          <small>Service Coordinator</small>

          <strong>
            {service.serviceCoordinator || "—"}
          </strong>
        </div>

      </div>

      {/* VISIT STATISTICS */}

      <div className="ash-visit-grid">

        <div className="ash-visit-item">
          <span>Total Visits</span>

          <strong>
            {service.totalVisits}
          </strong>
        </div>

        <div className="ash-visit-item ash-visit-item--success">
          <span>Completed</span>

          <strong>
            {service.completedVisits}
          </strong>
        </div>

        <div className="ash-visit-item ash-visit-item--pending">
          <span>Pending</span>

          <strong>
            {service.pendingVisits}
          </strong>
        </div>

      </div>

      {/* SERVICE PROGRESS */}

      <div className="ash-progress-section">

        <div className="ash-progress-heading">
          <strong>Visit Progress</strong>

          <span>
            {Math.round(progress)}%
          </span>
        </div>

        <div
          className="ash-progress-track"
          role="progressbar"
          aria-label={`${service.itemCode} visit progress`}
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`ash-progress-fill ${
              progress === 100 ? "is-completed" : ""
            }`}
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div className="ash-progress-caption">

          <span>
            {service.completedVisits} of{" "}
            {service.totalVisits} completed
          </span>

          <span>
            {service.pendingVisits} remaining
          </span>

        </div>

      </div>

    </article>
  );
}

// ==========================================
// MAIN AMC SERVICE HISTORY
// ==========================================

export default function AMCServiceHistory({
  summary,
  loading = false,
  error = "",
  onRefresh,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const services = summary?.services || [];

  // ==========================================
  // SERVICE CATEGORIES
  // ==========================================

  const categories = useMemo(() => {
    return [
      ...new Set(
        services
          .map((item) => item.amcType)
          .filter(Boolean)
      ),
    ];
  }, [services]);

  // ==========================================
  // AVAILABLE STATUSES
  // ==========================================

  const statuses = useMemo(() => {
    return [
      ...new Set(
        services
          .map((item) => item.status)
          .filter(Boolean)
      ),
    ];
  }, [services]);

  // ==========================================
  // SEARCH AND FILTER
  // ==========================================

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return services.filter((item) => {
      const searchable = [
        item.serviceCoordinator,
        item.itemCode,
        item.amcType,
        item.amcSubType,
        item.status,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        searchable.includes(query);

      const matchesCategory =
        category === "All" ||
        item.amcType === category;

      const matchesStatus =
        status === "All" ||
        item.status === status;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [services, search, category, status]);

  // ==========================================
  // OVERALL PROGRESS
  // ==========================================

  const overallProgress = getProgress(
    summary?.completedVisits,
    summary?.totalVisits
  );

  function displayValue(value) {
    if (loading) return "...";
    if (error || !summary) return "—";

    return value ?? 0;
  }

  function clearFilters() {
    setSearch("");
    setCategory("All");
    setStatus("All");
  }

  return (
    <section className="ash-root">

      {/* =====================================
          SUMMARY CARDS
      ====================================== */}

      <div className="ash-summary-grid">

        <SummaryCard
          icon={Layers}
          label="Total AMC Services"
          value={displayValue(summary?.totalServices)}
          description="Registered service items"
        />

        <SummaryCard
          icon={CalendarDays}
          label="Total Visits"
          value={displayValue(summary?.totalVisits)}
          description="Total scheduled visits"
        />

        <SummaryCard
          icon={CheckCircle2}
          label="Completed Visits"
          value={displayValue(summary?.completedVisits)}
          description="Successfully completed"
          type="success"
        />

        <SummaryCard
          icon={Clock3}
          label="Pending Visits"
          value={displayValue(summary?.pendingVisits)}
          description="Remaining service visits"
        />

      </div>

      {/* =====================================
          OVERALL VISIT PROGRESS
      ====================================== */}

      {!loading && !error && summary && (

        <div className="ash-overall-card">

          <div className="ash-overall-top">

            <div className="ash-overall-icon">
              <PackageCheck size={29} />
            </div>

            <div className="ash-overall-info">
              <h2>Overall Service Progress</h2>

              <p>
                Track the completion of your AMC service visits.
              </p>
            </div>

            <div className="ash-overall-percentage">
              <strong>
                {overallProgress.toFixed(1)}%
              </strong>

              <small>Completed</small>
            </div>

          </div>

          <div
            className="ash-overall-track"
            role="progressbar"
            aria-label="Overall service progress"
            aria-valuenow={Number(overallProgress.toFixed(1))}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              style={{
                width: `${overallProgress}%`,
              }}
            />
          </div>

          <div className="ash-overall-bottom">

            <span>
              <CheckCircle2 size={16} />

              {summary.completedVisits} visits completed
            </span>

            <span>
              <Clock3 size={16} />

              {summary.pendingVisits} visits pending
            </span>

          </div>

        </div>

      )}

      {/* =====================================
          SERVICE LIST PANEL
      ====================================== */}

      <div className="ash-panel">

        <div className="ash-panel-heading">

          <div>
            <span className="ash-eyebrow">
              AMC SERVICE MANAGEMENT
            </span>

            <h2>My AMC Services</h2>

            <p>
              View your services and monitor visit completion.
            </p>
          </div>

          <button
            type="button"
            className="ash-refresh"
            onClick={onRefresh}
            disabled={loading}
          >
            <RefreshCw
              size={17}
              className={loading ? "ash-spinner" : ""}
            />

            Refresh
          </button>

        </div>

        {/* =====================================
            SEARCH AND FILTERS
        ====================================== */}

        <div className="ash-toolbar">

          <div className="ash-search">

            <Search size={19} />

            <input
              type="search"
              placeholder="Search service, item or coordinator..."
              aria-label="Search AMC services"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>

          <select
            value={category}
            aria-label="Filter service category"
            onChange={(event) =>
              setCategory(event.target.value)
            }
          >
            <option value="All">
              All Services
            </option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

          <select
            value={status}
            aria-label="Filter visit status"
            onChange={(event) =>
              setStatus(event.target.value)
            }
          >
            <option value="All">
              All Statuses
            </option>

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

          <div className="ash-empty">

            <RefreshCw
              size={34}
              className="ash-spinner"
            />

            <h3>Loading AMC services...</h3>

            <p>
              Please wait while we fetch your service details.
            </p>

          </div>

        ) : error ? (

          /* ERROR STATE */

          <div className="ash-empty ash-error">

            <AlertCircle size={40} />

            <h3>Unable to load AMC services</h3>

            <p>{error}</p>

            <button
              type="button"
              className="ash-primary-button"
              onClick={onRefresh}
            >
              <RefreshCw size={16} />
              Try Again
            </button>

          </div>

        ) : !filteredServices.length ? (

          /* EMPTY STATE */

          <div className="ash-empty">

            <ShieldCheck
              size={44}
              strokeWidth={1.4}
            />

            <h3>No AMC services found</h3>

            <p>
              {services.length
                ? "Try changing your search or filters."
                : "Your registered AMC services will appear here."}
            </p>

            {!!services.length && (
              <button
                type="button"
                className="ash-primary-button"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            )}

          </div>

        ) : (

          /* =====================================
              AMC SERVICE CARDS
          ====================================== */

          <div className="ash-service-grid">

            {filteredServices.map((service) => (

              <ServiceCard
                key={service.id}
                service={service}
              />

            ))}

          </div>

        )}

        {/* =====================================
            SERVICE LIST FOOTER
        ====================================== */}

        {!loading && !error && summary && (

          <div className="ash-footer">

            <span>
              Showing {filteredServices.length} of{" "}
              {services.length} AMC service records
            </span>

            {(search ||
              category !== "All" ||
              status !== "All") && (

              <button
                type="button"
                onClick={clearFilters}
              >
                Clear Filters
              </button>

            )}

          </div>

        )}

      </div>

    </section>
  );
}