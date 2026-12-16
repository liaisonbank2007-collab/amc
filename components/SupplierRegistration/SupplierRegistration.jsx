"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./SupplierRegistration.scss";

const INITIAL_FORM = {
  supplier_name: "", supplier_type: "Company", supplier_group: "Services",
  country: "India", pan: "", website: "", custom_services: "Buying",
  address: {
    address_title: "", address_type: "Billing", address_line1: "",
    address_line2: "", city: "", state: "", pincode: "", country: "India",
    email_id: "", custom_kyc_mobile_no: "",
  },
  contact: {
    first_name: "", last_name: "", salutation: "", designation: "",
    gender: "", department: "", mobile_no: "", phone: "",
    is_primary_contact: 1,
    emails: [{ email_id: "", is_primary: 1 }],
    phones: [{ phone: "", is_primary_phone: 1, is_primary_mobile_no: 1 }],
  },
};

function Flag({ label, value, onChange, disabled }) {
  return <label className="sr-flag"><input type="checkbox" checked={Boolean(value)} onChange={e => onChange(e.target.checked ? 1 : 0)} disabled={disabled} />{label}</label>;
}

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  options,
  placeholder,
  full = false,
  textarea = false,
  disabled = false,
}) {
  return (
    <label
      className={`sr-field ${full ? "sr-field--full" : ""}`}
    >
      <span className="sr-field-label">
        {label}
        {required && <b> *</b>}
      </span>

      {options ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
        >
          <option value="">Select {label}</option>

          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          rows={3}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          required={required}
          disabled={disabled}
          maxLength={200}
        />
      )}
    </label>
  );
}

export default function SupplierRegistration({
  open,
  onClose,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [supplierId, setSupplierId] = useState(null);

  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // ==========================================
  // BODY LOCK, ESCAPE AND KEYBOARD FOCUS
  // ==========================================

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === "Escape" && !loading) {
        onClose();
      }

      if (event.key !== "Tab") return;

      const elements = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'
      );

      if (!elements?.length) return;

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      previousFocus?.focus();
    };
  }, [open, onClose, loading]);

  useEffect(() => {
    if (!open) {
      setError("");
      setSuccess(false);
      setSupplierId(null);
    }
  }, [open]);

  const updateField = (path, value) => {
    setForm(previous => {
      const next = structuredClone(previous);
      const keys = path.split(".");
      const key = keys.pop();
      const target = keys.reduce((obj, part) => obj[part], next);
      target[key] = key === "pan" ? value.toUpperCase() : value;
      return next;
    });
    setError("");
  };

  const handleChange = event => updateField(event.target.name, event.target.value);

  const addRow = kind => setForm(previous => ({ ...previous, contact: {
    ...previous.contact,
    [kind]: [...previous.contact[kind], kind === "emails"
      ? { email_id: "", is_primary: 0 }
      : { phone: "", is_primary_phone: 0, is_primary_mobile_no: 0 }],
  }}));

  const removeRow = (kind, index) => setForm(previous => ({ ...previous, contact: {
    ...previous.contact, [kind]: previous.contact[kind].filter((_, i) => i !== index),
  }}));

  const setPrimary = (kind, index, key, value) => setForm(previous => ({ ...previous, contact: {
    ...previous.contact, [kind]: previous.contact[kind].map((row, i) => ({
      ...row, [key]: i === index ? value : value ? 0 : row[key],
    })),
  }}));

  // ==========================================
  // SUBMIT SUPPLIER DATA
  // ==========================================

const handleSubmit = async (event) => {
  event.preventDefault();

  if (loading) return;

  setLoading(true);
  setError("");
  setSuccess(false);
  setSupplierId(null);

  // Convert API messages into readable text.
  const getErrorMessage = (value) => {
    if (!value) return "";

    if (typeof value === "string") {
      return value === "[object Object]" ? "" : value;
    }

    if (Array.isArray(value)) {
      return value
        .map(getErrorMessage)
        .filter(Boolean)
        .join(", ");
    }

    if (typeof value === "object") {
      return (
        getErrorMessage(value.message) ||
        getErrorMessage(value.error) ||
        getErrorMessage(value.exception) ||
        ""
      );
    }

    return String(value);
  };

  try {
    const backendUrl =
      process.env.NEXT_PUBLIC_BACKEND_URL;

    if (!backendUrl) {
      throw new Error("Backend URL is not configured.");
    }

    // ==========================================
    // SUPPLIER PAYLOAD - UNCHANGED
    // ==========================================

    const payload = {
      action: "create_supplier",

      data: {
        ...form,

        address: {
          ...form.address,
        },

        contact: {
          ...form.contact,

          emails: form.contact.emails.filter(
            (row) => row.email_id.trim()
          ),

          phones: form.contact.phones.filter(
            (row) => row.phone.trim()
          ),
        },
      },
    };

    // ==========================================
    // CALL BACKEND API
    // ==========================================

    const response = await fetch(
      `${backendUrl.replace(/\/+$/, "")}/amc/supplier-registration`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();

    // ==========================================
    // NORMALIZE FRAPPE RESPONSE
    // ==========================================

    const result =
      data?.message &&
      typeof data.message === "object" &&
      !Array.isArray(data.message)
        ? data.message
        : data;

    const finalResult =
      result?.data &&
      typeof result.data === "object"
        ? result.data
        : result;

    // ==========================================
    // CHECK SUCCESS STATUS
    // ==========================================

    const isSuccess =
      response.ok &&
      data?.success !== false &&
      result?.success !== false &&
      finalResult?.success !== false &&
      (
        data?.success === true ||
        result?.success === true ||
        finalResult?.success === true
      );

    if (!isSuccess) {
      const errorMessage =
        getErrorMessage(finalResult?.message) ||
        getErrorMessage(result?.message) ||
        getErrorMessage(data?.message) ||
        getErrorMessage(data?.error) ||
        "Unable to confirm supplier registration. Please verify the registration before retrying.";

      throw new Error(errorMessage);
    }

    // ==========================================
    // GET SUPPLIER REFERENCE ID
    // ==========================================

    const referenceId =
      finalResult?.supplier_id ||
      result?.supplier_id ||
      data?.supplier_id ||
      null;

    setSupplierId(
      typeof referenceId === "string" ||
      typeof referenceId === "number"
        ? referenceId
        : null
    );

    // ==========================================
    // SHOW SUCCESS SCREEN
    // ==========================================

    setError("");
    setSuccess(true);

    // Reset form only after confirmed success.
    setForm(structuredClone(INITIAL_FORM));

  } catch (error) {
    setSuccess(false);

    setError(
      getErrorMessage(error) ||
      "Something went wrong. Please try again."
    );

  } finally {
    setLoading(false);
  }
};

  const fieldProps = (name) => ({
    name,
    value: name.split(".").reduce((obj, key) => obj[key], form),
    onChange: handleChange,
    disabled: loading,
  });

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="sr-overlay"
      onClick={(event) => {
        if (
          event.target === event.currentTarget &&
          !loading
        ) {
          onClose();
        }
      }}
    >
      <div
        className="sr-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sr-title"
        ref={dialogRef}
      >
        {/* HEADER */}

        <div className="sr-header">
          <div>
            <span className="sr-eyebrow">
              LIAISON BANK AMC · PARTNER NETWORK
            </span>

            <h2 id="sr-title">
              Supplier Registration
            </h2>

            <p>
              Grow your business with Liaison Bank.
            </p>
          </div>

          <button
            ref={closeRef}
            type="button"
            className="sr-close"
            onClick={onClose}
            disabled={loading}
            aria-label="Close registration"
          >
            ×
          </button>
        </div>

        {success ? (
          <div className="sr-success" role="status">
            <div className="sr-success-icon">
              ✓
            </div>

            <h3>Registration Successful!</h3>

            <p>
              Thank you for registering as a supplier
              with Liaison Bank AMC.
            </p>

            {supplierId && (
              <div className="sr-reference">
                Supplier ID: <strong>{supplierId}</strong>
              </div>
            )}

            <button
              type="button"
              className="sr-submit"
              onClick={onClose}
            >
              Done
            </button>
          </div>
        ) : (
          <form
            className="sr-form"
            onSubmit={handleSubmit}
          >
            <div className="sr-body">

              <section className="sr-section">
                <div className="sr-section-title"><span>01</span><h3>Supplier Information</h3></div>
                <div className="sr-grid">
                  <FormField label="Supplier Name" {...fieldProps("supplier_name")} required />
                  <FormField label="Supplier Type" {...fieldProps("supplier_type")} required options={["Company", "Individual", "Partnership"]} />
                  <FormField label="Supplier Group" {...fieldProps("supplier_group")} required disabled />
                  <FormField label="Country" {...fieldProps("country")} required />
                  <FormField label="PAN Number" {...fieldProps("pan")}  />
                  <FormField label="Website" {...fieldProps("website")} type="url" />
                  <FormField label="Custom Services" {...fieldProps("custom_services")} required disabled />
                </div>
              </section>
              <section className="sr-section">
                <div className="sr-section-title"><span>02</span><h3>Address Information</h3></div>
                <div className="sr-grid">
                  <FormField label="Address Title" {...fieldProps("address.address_title")} required />
                  <FormField label="Address Type" {...fieldProps("address.address_type")} required options={["Billing", "Shipping", "Office", "Other"]} />
                  <FormField label="Address Line 1" {...fieldProps("address.address_line1")} required full />
                  <FormField label="Address Line 2" {...fieldProps("address.address_line2")} full />
                  <FormField label="City" {...fieldProps("address.city")} required />
                  <FormField label="State" {...fieldProps("address.state")}  />
                  <FormField label="Pincode" {...fieldProps("address.pincode")}  />
                  <FormField label="Country" {...fieldProps("address.country")} required />
                  <FormField label="Email ID" {...fieldProps("address.email_id")} type="email" />
                  <FormField label="KYC Mobile Number" {...fieldProps("address.custom_kyc_mobile_no")} type="tel" />
                </div>
              </section>
              <section className="sr-section">
                <div className="sr-section-title"><span>03</span><h3>Contact Information</h3></div>
                <div className="sr-grid">
                  <FormField label="First Name" {...fieldProps("contact.first_name")} required />
                  <FormField label="Last Name" {...fieldProps("contact.last_name")}  />
                  <FormField label="Salutation" {...fieldProps("contact.salutation")}  />
                  <FormField label="Designation" {...fieldProps("contact.designation")}  />
                  <FormField label="Gender" {...fieldProps("contact.gender")}  />
                  <FormField label="Department" {...fieldProps("contact.department")}  />
                  <FormField label="Mobile Number" {...fieldProps("contact.mobile_no")} type="tel" />
                  <FormField label="Phone" {...fieldProps("contact.phone")} type="tel" />
                  <Flag label="Primary Contact" value={form.contact.is_primary_contact} onChange={v => updateField("contact.is_primary_contact", v)} disabled={loading} />
                </div>
              </section>
              <section className="sr-section">
                <div className="sr-section-title"><span>04</span><h3>Email Addresses</h3></div>
                {form.contact.emails.map((row, index) => (
                  <div className="sr-repeat" key={index}>
                    <FormField label="Email ID" type="email" {...fieldProps(`contact.emails.${index}.email_id`)} />
                    <div className="sr-repeat-actions">
                      <Flag label="Primary Email" value={row.is_primary} onChange={v => setPrimary("emails", index, "is_primary", v)} disabled={loading} />
                      <button type="button" className="sr-cancel" disabled={loading} onClick={() => removeRow("emails", index)}>Remove</button>
                    </div>
                  </div>
                ))}
                <button type="button" className="sr-cancel" disabled={loading} onClick={() => addRow("emails")}>+ Add Email</button>
              </section>
              <section className="sr-section">
                <div className="sr-section-title"><span>05</span><h3>Phone Numbers</h3></div>
                {form.contact.phones.map((row, index) => (
                  <div className="sr-repeat" key={index}>
                    <FormField label="Phone Number" type="tel" {...fieldProps(`contact.phones.${index}.phone`)} />
                    <div className="sr-repeat-actions">
                      <Flag label="Primary Phone" value={row.is_primary_phone} onChange={v => setPrimary("phones", index, "is_primary_phone", v)} disabled={loading} />
                      <Flag label="Primary Mobile Number" value={row.is_primary_mobile_no} onChange={v => setPrimary("phones", index, "is_primary_mobile_no", v)} disabled={loading} />
                      <button type="button" className="sr-cancel" disabled={loading} onClick={() => removeRow("phones", index)}>Remove</button>
                    </div>
                  </div>
                ))}
                <button type="button" className="sr-cancel" disabled={loading} onClick={() => addRow("phones")}>+ Add Phone</button>
              </section>
              {error && (
                <div className="sr-error" role="alert">
                  {error}
                </div>
              )}

            </div>

            {/* FOOTER */}

            <div className="sr-footer">
              <span className="sr-required">
                * Required fields
              </span>

              <div className="sr-actions">

                <button
                  type="button"
                  className="sr-cancel"
                  onClick={onClose}
                  disabled={loading}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="sr-submit"
                  disabled={loading}
                >
                  {loading && (
                    <span className="sr-spinner" />
                  )}

                  {loading
                    ? "Submitting..."
                    : "Submit Registration"}
                </button>

              </div>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}