"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import "./EnquiryForm.scss";

// ==========================================
// BACKEND API
// ==========================================

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

// ==========================================
// COUNTRY CODES
// ==========================================

const COUNTRIES = [
  { code: "+91", country: "IN" },
  { code: "+1", country: "US/CA" },
  { code: "+44", country: "UK" },
  { code: "+971", country: "UAE" },
  { code: "+65", country: "SG" },
  { code: "+61", country: "AU" },
];

// ==========================================
// INITIAL FORM
// ==========================================

const INITIAL = {
  name: "",
  email: "",
  countryCode: "+91",
  phone: "",
  company: "",
  service: [],
  message: "",
};

// ==========================================
// API ERROR HANDLER
// ==========================================

function getErrorMessage(data) {
  if (Array.isArray(data?.message)) {
    return data.message.join(", ");
  }

  if (typeof data?.message === "string") {
    return data.message;
  }

  if (typeof data?.error === "string") {
    return data.error;
  }

  return "Unable to submit your enquiry. Please try again.";
}

// ==========================================
// ENQUIRY FORM COMPONENT
// ==========================================

export default function EnquiryForm({ onSuccess }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");

  // ==========================================
  // SERVICES STATE
  // ==========================================

  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState("");

  // ==========================================
  // FETCH SERVICES FROM BACKEND
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    const fetchServices = async () => {
      try {
        setServicesLoading(true);
        setServicesError("");

        if (!API_URL) {
          throw new Error(
            "Backend API URL is not configured."
          );
        }

        const response = await fetch(
          `${API_URL.replace(/\/+$/, "")}/public/services`,
          {
            method: "GET",

            headers: {
              Accept: "application/json",
            },

            cache: "no-store",

            signal: controller.signal,
          }
        );

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(getErrorMessage(data));
        }

        // SUPPORT DIFFERENT API RESPONSE STRUCTURES

        const serviceList = Array.isArray(data)
          ? data
          : Array.isArray(data?.data)
            ? data.data
            : Array.isArray(data?.services)
              ? data.services
              : Array.isArray(data?.data?.services)
                ? data.data.services
                : null;

        if (!serviceList) {
          throw new Error(
            "Invalid services API response."
          );
        }

        // KEEP VALID SERVICES ONLY

        const validServices = serviceList.filter(
          (service) =>
            service &&
            service.id &&
            service.amcType &&
            (
              service.isViewWebsite === undefined ||
              Number(service.isViewWebsite) === 1
            )
        );

        // REMOVE DUPLICATE SERVICE IDS

        const uniqueServices = Array.from(
          new Map(
            validServices.map((service) => [
              service.id,
              service,
            ])
          ).values()
        );

        if (!controller.signal.aborted) {
          setServices(uniqueServices);
        }

      } catch (error) {
        if (controller.signal.aborted) return;

        console.error(
          "Failed to fetch services:",
          error
        );

        setServices([]);

        setServicesError(
          error instanceof Error
            ? error.message
            : "Unable to load services."
        );

      } finally {
        if (!controller.signal.aborted) {
          setServicesLoading(false);
        }
      }
    };

    fetchServices();

    return () => {
      controller.abort();
    };
  }, []);

  // ==========================================
  // UPDATE FORM FIELD
  // ==========================================

  const update = (field) => (e) => {
    const value = e.target.value;

    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));

    setServerError("");

    if (status === "error") {
      setStatus("idle");
    }
  };

  // ==========================================
  // HANDLE SERVICE SELECTION
  // ==========================================

const handleServiceChange = (e) => {
  const { checked, value } = e.target;

  setForm((prev) => ({
    ...prev,

    service: checked
      ? [...new Set([...prev.service, value])]
      : prev.service.filter(
          (id) => id !== value
        ),
  }));

  setErrors((prev) => ({
    ...prev,
    service: undefined,
  }));

  setServerError("");

  if (status === "error") {
    setStatus("idle");
  }
};
  // ==========================================
  // FORM VALIDATION
  // ==========================================

  const validate = () => {
    const next = {};

    // FULL NAME

    if (!form.name.trim()) {
      next.name = "Please enter your name.";
    }

    // EMAIL

    if (!form.email.trim()) {
      next.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email.trim()
      )
    ) {
      next.email =
        "Please enter a valid email address.";
    }

    // PHONE NUMBER

    const cleanPhone = form.phone.replace(/\D/g, "");

    if (!form.phone.trim()) {
      next.phone =
        "Please enter your phone number.";
    } else if (
      cleanPhone.length < 7 ||
      cleanPhone.length > 12
    ) {
      next.phone =
        "Please enter a valid phone number.";
    }

    // SERVICE

if (!form.service.length) {
  next.service =
    "Please select at least one service.";
} else if (
  !form.service.every((id) =>
    services.some(
      (service) => service.id === id
    )
  )
) {
  next.service =
    "Please select valid services.";
}

    // MESSAGE

    if (!form.message.trim()) {
      next.message =
        "Please tell us about your requirement.";
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  // ==========================================
  // SUBMIT ENQUIRY
  // ==========================================

const handleSubmit = async (e) => {
  e.preventDefault();

  setServerError("");

  if (status === "submitting") return;

  if (!validate()) return;

  setStatus("submitting");

  try {
    if (!API_URL) {
      throw new Error(
        "Backend API URL is not configured."
      );
    }

    // FORMAT PHONE NUMBER

    const rawPhone =
      form.phone.replace(/\D/g, "");

    const formattedPhone =
      `${form.countryCode}${rawPhone}`;

    // =====================================
    // MULTIPLE SELECTED SERVICE IDS
    // =====================================

    const selectedServiceIds = [
      ...new Set(form.service),
    ];

    if (!selectedServiceIds.length) {
      throw new Error(
        "Please select at least one service."
      );
    }

    // =====================================
    // NESTJS ENQUIRY PAYLOAD
    // =====================================

    const payload = {
      fullName: form.name.trim(),

      email: form.email.trim().toLowerCase(),

      mobile: formattedPhone,

      companyName:
        form.company.trim() || undefined,

      // SEND ALL SELECTED SERVICE UUIDS

      serviceIds: selectedServiceIds,

      location: "Not specified",

      message: form.message.trim(),

      sourcePage: window.location.pathname,
    };

    // =====================================
    // DIRECT BACKEND API
    // =====================================

    const response = await fetch(
      `${API_URL.replace(/\/+$/, "")}/enquiries`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(payload),

        cache: "no-store",
      }
    );

    const data =
      await response.json().catch(() => ({}));

    console.log(
      "AMC enquiry API response:",
      data
    );

    if (!response.ok || data.success !== true) {
      throw new Error(
        getErrorMessage(data)
      );
    }

    // =====================================
    // SUCCESS
    // =====================================

    setStatus("success");

    setForm({
      ...INITIAL,
      service: [],
    });

    setErrors({});

    setServerError("");

    onSuccess?.();

  } catch (err) {
    console.error(
      "Enquiry submission error:",
      err
    );

    setServerError(
      err instanceof Error
        ? err.message
        : "Something went wrong. Please try again."
    );

    setStatus("error");
  }
};

  // ==========================================
  // SUCCESS SCREEN
  // ==========================================

  if (status === "success") {
    return (
      <div
        className="enquiry-success"
        role="status"
      >
        <div
          className="enquiry-success-icon"
          aria-hidden="true"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M20 6L9 17l-5-5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h2>Thank you — enquiry received.</h2>

        <p>
          A member of our team will be in touch
          within one business day. For urgent
          matters, call{" "}
          <a href="tel:+919769458515">
            +91 97694 58515
          </a>
          .
        </p>

        <button
          type="button"
          className="enquiry-btn enquiry-btn--ghost"
          onClick={() => {
            setStatus("idle");
            setServerError("");
          }}
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  // ==========================================
  // FORM UI
  // ==========================================

  return (
    <form
      className="enquiry-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="enquiry-grid">

        {/* =====================================
            FULL NAME
        ===================================== */}

        <div className="enquiry-field">

          <label htmlFor="enq-name">
            Full name <span className="req">*</span>
          </label>

          <input
            id="enq-name"
            name="name"
            type="text"
            value={form.name}
            onChange={update("name")}
            placeholder="e.g. Ananya Sharma"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={
              errors.name
                ? "enq-name-error"
                : undefined
            }
          />

          {errors.name && (
            <span
              id="enq-name-error"
              className="enquiry-error"
            >
              {errors.name}
            </span>
          )}

        </div>

        {/* =====================================
            EMAIL
        ===================================== */}

        <div className="enquiry-field">

          <label htmlFor="enq-email">
            Email <span className="req">*</span>
          </label>

          <input
            id="enq-email"
            name="email"
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={
              errors.email
                ? "enq-email-error"
                : undefined
            }
          />

          {errors.email && (
            <span
              id="enq-email-error"
              className="enquiry-error"
            >
              {errors.email}
            </span>
          )}

        </div>

        {/* =====================================
            PHONE WITH COUNTRY CODE
        ===================================== */}

        <div className="enquiry-field">

          <label htmlFor="enq-phone">
            Phone <span className="req">*</span>
          </label>

          <div className="enquiry-phone-wrapper">

            <select
              className="enquiry-phone-code"
              value={form.countryCode}
              onChange={update("countryCode")}
              aria-label="Country code"
            >
              {COUNTRIES.map((country) => (
                <option
                  key={country.country}
                  value={country.code}
                >
                  {country.code} ({country.country})
                </option>
              ))}
            </select>

            <input
              id="enq-phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={update("phone")}
              placeholder="98765 43210"
              autoComplete="tel-national"
              aria-invalid={!!errors.phone}
              aria-describedby={
                errors.phone
                  ? "enq-phone-error"
                  : undefined
              }
              maxLength={15}
            />

          </div>

          {errors.phone && (
            <span
              id="enq-phone-error"
              className="enquiry-error"
            >
              {errors.phone}
            </span>
          )}

        </div>

        {/* =====================================
            COMPANY NAME
        ===================================== */}

        <div className="enquiry-field">

          <label htmlFor="enq-company">
            Company / organisation
          </label>

          <input
            id="enq-company"
            name="company"
            type="text"
            value={form.company}
            onChange={update("company")}
            placeholder="Optional"
            autoComplete="organization"
          />

        </div>

        {/* =====================================
            DYNAMIC SERVICES
        ===================================== */}


<div className="enquiry-field enquiry-field--full">

  <span
    id="enq-service-label"
    className="enquiry-label"
  >
    Service of interest{" "}
    <span className="req">*</span>
  </span>

  <div
    className="enquiry-checkboxes"
    role="group"
    aria-labelledby="enq-service-label"
    aria-invalid={!!errors.service}
    aria-describedby={
      errors.service
        ? "enq-service-error"
        : undefined
    }
  >

    {servicesLoading ? (

      <p role="status">
        Loading services...
      </p>

    ) : servicesError ? (

      <p
        className="enquiry-error"
        role="alert"
      >
        {servicesError}
      </p>

    ) : services.length === 0 ? (

      <p>No services available.</p>

    ) : (

      services.map((service) => (

        <label
          key={service.id}
          className="enquiry-checkbox"
        >

          <input
            type="checkbox"
            name="service"
            value={service.id}

            checked={
              form.service.includes(service.id)
            }

            onChange={handleServiceChange}

            disabled={
              status === "submitting"
            }
          />

          <span>
            {service.amcType}
          </span>

        </label>

      ))

    )}

  </div>

  {errors.service && (
    <span
      id="enq-service-error"
      className="enquiry-error"
    >
      {errors.service}
    </span>
  )}

</div>
        {/* =====================================
            MESSAGE
        ===================================== */}

        <div className="enquiry-field enquiry-field--full">

          <label htmlFor="enq-message">
            Your requirement{" "}
            <span className="req">*</span>
          </label>

          <textarea
            id="enq-message"
            name="message"
            rows={4}
            value={form.message}
            onChange={update("message")}
            placeholder="Briefly describe your requirement, timeline, and location…"
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message
                ? "enq-message-error"
                : undefined
            }
          />

          {errors.message && (
            <span
              id="enq-message-error"
              className="enquiry-error"
            >
              {errors.message}
            </span>
          )}

        </div>

      </div>

      {/* =====================================
          SERVER ERROR
      ===================================== */}

      {status === "error" && (
        <p
          className="enquiry-form-error"
          role="alert"
        >
          {serverError ||
            "Something went wrong. Please try again or email"}{" "}

          <a href="mailto:ceo.desk@liaisonbank.com">
            ceo.desk@liaisonbank.com
          </a>
          .
        </p>
      )}

      {/* =====================================
          SUBMIT BUTTON
      ===================================== */}

      <div className="enquiry-actions">

        <button
          type="submit"
          className="enquiry-btn"
          disabled={
            status === "submitting" ||
            servicesLoading ||
            services.length === 0
          }
        >

          {status === "submitting"
            ? "Sending…"
            : "Submit enquiry"}

          {status !== "submitting" && (
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}

        </button>

        <p className="enquiry-privacy">
          By submitting, you agree to our{" "}
          <Link href="/privacy-policy">
            Privacy Policy
          </Link>
          .
        </p>

      </div>

    </form>
  );
}