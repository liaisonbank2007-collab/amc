
"use client";

import { useEffect, useRef, useState } from "react";
import "./AssociationRegistration.scss";

// ==========================================
// INITIAL FORM
// ==========================================

const INITIAL_FORM = {
  association_name: "",
  salutation: "",
  first_name: "",
  last_name: "",
  date_of_birth: "",
  aadhar_number: "",
  pan_number: "",
};

const EMPTY_ADDRESS = {
  address_title: "",
  address_type: "Billing",
  address_line1: "",
  address_line2: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
  phone: "",
  is_primary_address: 0,
};

const EMPTY_CONTACT = {
  first_name: "",
  last_name: "",
  email_id: "",
  mobile_no: "",
  designation: "",
  is_primary_contact: 0,
};

const SALUTATIONS = ["Mr", "Mrs", "Ms", "Dr"];

const ADDRESS_TYPES = [
  "Billing",
  "Office",
  "Shipping",
];

// ==========================================
// REUSABLE FORM FIELD
// ==========================================

function FormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = true,
  options,
  placeholder,
  full = false,
  textarea = false,
  ...rest
}) {
  const props = {
    name,
    value,
    onChange,
    required,
    ...rest,
  };

  return (
    <label
      className={`ar-field ${
        full ? "ar-field--full" : ""
      }`}
    >
      <span className="ar-label">
        {label}
        {required && <b> *</b>}
      </span>

      {options ? (
        <select {...props}>
          <option value="">Select {label}</option>

          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : textarea ? (
        <textarea
          {...props}
          rows={3}
          placeholder={placeholder}
        />
      ) : (
        <input
          {...props}
          type={type}
          placeholder={
            placeholder ||
            `Enter ${label.toLowerCase()}`
          }
        />
      )}
    </label>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function AssociationRegistration({
  open,
  onClose,
}) {
  const [form, setForm] = useState({
    ...INITIAL_FORM,
  });

  const [addresses, setAddresses] = useState([
    {
      ...EMPTY_ADDRESS,
      id: 1,
      is_primary_address: 1,
    },
  ]);

  const [contacts, setContacts] = useState([
    {
      ...EMPTY_CONTACT,
      id: 1,
      is_primary_contact: 1,
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);

  const [associationId, setAssociationId] =
    useState(null);

  const dialogRef = useRef(null);
  const submittingRef = useRef(false);

  const nextAddressId = useRef(2);
  const nextContactId = useRef(2);

  // ==========================================
  // MODAL OPEN / CLOSE
  // ==========================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }

    if (!open) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [open]);

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    setForm({ ...INITIAL_FORM });

    setAddresses([
      {
        ...EMPTY_ADDRESS,
        id: nextAddressId.current++,
        is_primary_address: 1,
      },
    ]);

    setContacts([
      {
        ...EMPTY_CONTACT,
        id: nextContactId.current++,
        is_primary_contact: 1,
      },
    ]);

    setConsent(false);
    setError("");
    setSuccess(false);
    setAssociationId(null);
  };

  const handleClose = () => {
    if (submittingRef.current) return;

    resetForm();
    onClose?.();
  };

  // ==========================================
  // PERSONAL INFORMATION
  // ==========================================

  const handleChange = (event) => {
    const { name } = event.target;

    let value = event.target.value;

    if (name === "aadhar_number") {
      value = value
        .replace(/\D/g, "")
        .slice(0, 12);
    }

    if (name === "pan_number") {
      value = value
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .slice(0, 10);
    }

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // ==========================================
  // ADDRESS MANAGEMENT
  // ==========================================

  const addAddress = () => {
    const id = nextAddressId.current++;

    setAddresses((previous) => [
      ...previous,
      {
        ...EMPTY_ADDRESS,
        id,
        address_type: "Office",
        is_primary_address: 0,
      },
    ]);

    setError("");
  };

  const updateAddress = (id, name, value) => {
    if (name === "pincode") {
      value = value
        .replace(/\D/g, "")
        .slice(0, 6);
    }

    if (name === "phone") {
      value = value
        .replace(/[^0-9+() -]/g, "")
        .slice(0, 19);
    }

    setAddresses((previous) =>
      previous.map((address) =>
        address.id === id
          ? {
              ...address,
              [name]: value,
            }
          : address
      )
    );

    setError("");
  };

  const removeAddress = (id) => {
    setAddresses((previous) => {
      if (previous.length <= 1) {
        return previous;
      }

      const updated = previous.filter(
        (address) => address.id !== id
      );

      const hasPrimary = updated.some(
        (address) =>
          address.is_primary_address === 1
      );

      if (!hasPrimary) {
        updated[0] = {
          ...updated[0],
          is_primary_address: 1,
        };
      }

      return updated;
    });

    setError("");
  };

  const setPrimaryAddress = (id) => {
    setAddresses((previous) =>
      previous.map((address) => ({
        ...address,
        is_primary_address:
          address.id === id ? 1 : 0,
      }))
    );
  };

  // ==========================================
  // CONTACT MANAGEMENT
  // ==========================================

  const addContact = () => {
    const id = nextContactId.current++;

    setContacts((previous) => [
      ...previous,
      {
        ...EMPTY_CONTACT,
        id,
        is_primary_contact: 0,
      },
    ]);

    setError("");
  };

  const updateContact = (id, name, value) => {
    if (name === "mobile_no") {
      value = value
        .replace(/[^0-9+() -]/g, "")
        .slice(0, 19);
    }

    setContacts((previous) =>
      previous.map((contact) =>
        contact.id === id
          ? {
              ...contact,
              [name]: value,
            }
          : contact
      )
    );

    setError("");
  };

  const removeContact = (id) => {
    setContacts((previous) => {
      if (previous.length <= 1) {
        return previous;
      }

      const updated = previous.filter(
        (contact) => contact.id !== id
      );

      const hasPrimary = updated.some(
        (contact) =>
          contact.is_primary_contact === 1
      );

      if (!hasPrimary) {
        updated[0] = {
          ...updated[0],
          is_primary_contact: 1,
        };
      }

      return updated;
    });

    setError("");
  };

  const setPrimaryContact = (id) => {
    setContacts((previous) =>
      previous.map((contact) => ({
        ...contact,
        is_primary_contact:
          contact.id === id ? 1 : 0,
      }))
    );
  };

  // ==========================================
  // COPY PERSONAL DETAILS TO CONTACT
  // ==========================================

  const copyPersonalDetails = (id) => {
    setContacts((previous) =>
      previous.map((contact) =>
        contact.id === id
          ? {
              ...contact,
              first_name: form.first_name,
              last_name: form.last_name,
            }
          : contact
      )
    );

    setError("");
  };

  // ==========================================
  // VALIDATION
  // ==========================================

  const validateForm = () => {
    if (
      !form.association_name.trim() ||
      !form.first_name.trim() ||
      !form.last_name.trim() ||
      !form.salutation ||
      !form.date_of_birth
    ) {
      return "Please complete personal information.";
    }

    if (!consent) {
      return "Please provide consent before submitting.";
    }

    if (!/^[0-9]{12}$/.test(form.aadhar_number)) {
      return "Aadhaar number must contain 12 digits.";
    }

    if (
      !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(
        form.pan_number
      )
    ) {
      return "Please enter a valid PAN number.";
    }

    if (addresses.length === 0) {
      return "Please add at least one address.";
    }

    if (contacts.length === 0) {
      return "Please add at least one contact.";
    }

    for (let i = 0; i < addresses.length; i++) {
      const address = addresses[i];

      if (
        !address.address_type ||
        !address.address_line1.trim() ||
        !address.city.trim() ||
        !address.state.trim() ||
        !address.country.trim()
      ) {
        return `Please complete Address ${i + 1}.`;
      }

      if (
        !/^[1-9][0-9]{5}$/.test(address.pincode)
      ) {
        return `Please enter a valid PIN code for Address ${
          i + 1
        }.`;
      }

      if (
        address.phone.trim() &&
        !/^\+?[0-9]{10,15}$/.test(
          address.phone.replace(/[() -]/g, "")
        )
      ) {
        return `Invalid phone number for Address ${
          i + 1
        }.`;
      }
    }

    for (let i = 0; i < contacts.length; i++) {
      const contact = contacts[i];

      if (
        !contact.first_name.trim() ||
        !contact.last_name.trim() ||
        !contact.email_id.trim() ||
        !contact.mobile_no.trim()
      ) {
        return `Please complete Contact ${i + 1}.`;
      }

      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
          contact.email_id.trim()
        )
      ) {
        return `Invalid email for Contact ${i + 1}.`;
      }

      if (
        !/^\+?[0-9]{10,15}$/.test(
          contact.mobile_no.replace(/[() -]/g, "")
        )
      ) {
        return `Invalid mobile number for Contact ${
          i + 1
        }.`;
      }
    }

    if (
      addresses.filter(
        (address) =>
          address.is_primary_address === 1
      ).length !== 1
    ) {
      return "Please select one primary address.";
    }

    if (
      contacts.filter(
        (contact) =>
          contact.is_primary_contact === 1
      ).length !== 1
    ) {
      return "Please select one primary contact.";
    }

    return "";
  };

  // ==========================================
  // SUBMIT REGISTRATION
  // ==========================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submittingRef.current) return;

    setError("");

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    const primaryAddress = addresses.find(
      (address) =>
        address.is_primary_address === 1
    );

    const primaryContact = contacts.find(
      (contact) =>
        contact.is_primary_contact === 1
    );

    // ==========================================
    // EXACT FRAPPE PAYLOAD
    // ==========================================

    const payload = {
      association_name:
        form.association_name.trim(),

      salutation: form.salutation,

      first_name: form.first_name.trim(),

      last_name: form.last_name.trim(),

      date_of_birth: form.date_of_birth,

      pincode: String(
        primaryAddress.pincode
      ).trim(),

      city: primaryAddress.city.trim(),

      state: primaryAddress.state.trim(),

      country: primaryAddress.country.trim(),

      contact_person:
        `${primaryContact.first_name} ${primaryContact.last_name}`.trim(),

      email: primaryContact.email_id.trim(),

      aadhar_number: form.aadhar_number,

      pan_number: form.pan_number,

      addresses: addresses.map((address) => ({
        address_title:
          address.address_title.trim() ||
          `${form.association_name.trim()} - ${address.address_type}`,

        address_type: address.address_type,

        address_line1:
          address.address_line1.trim(),

        ...(address.address_line2.trim()
          ? {
              address_line2:
                address.address_line2.trim(),
            }
          : {}),

        city: address.city.trim(),

        state: address.state.trim(),

        country: address.country.trim(),

        pincode: String(
          address.pincode
        ).trim(),

        ...(address.phone.trim()
          ? {
              phone: address.phone.replace(
                /[() -]/g,
                ""
              ),
            }
          : {}),

        ...(address.is_primary_address === 1
          ? {
              is_primary_address: 1,
            }
          : {}),
      })),

      contacts: contacts.map((contact) => ({
        first_name: contact.first_name.trim(),

        last_name: contact.last_name.trim(),

        email_id: contact.email_id.trim(),

        mobile_no: contact.mobile_no.replace(
          /[() -]/g,
          ""
        ),

        designation: contact.designation.trim(),

        ...(contact.is_primary_contact === 1
          ? {
              is_primary_contact: 1,
            }
          : {}),
      })),
    };

    submittingRef.current = true;
    setLoading(true);

    try {
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL;

      if (!backendUrl) {
        throw new Error(
          "Backend URL is not configured."
        );
      }

      const response = await fetch(
        `${backendUrl.replace(
          /\/$/,
          ""
        )}/association-registration`,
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

      const data = await response
        .json()
        .catch(() => null);

      if (
        !response.ok ||
        data?.success !== true
      ) {
        throw new Error(
          Array.isArray(data?.message)
            ? data.message.join(", ")
            : data?.message ||
                "Association registration failed."
        );
      }

      setAssociationId(
        data.association_id || null
      );

      setSuccess(true);
    } catch (error) {
      setError(
        error.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  // ==========================================
  // FIELD PROPERTIES
  // ==========================================

  const fieldProps = (name) => ({
    name,
    value: form[name],
    onChange: handleChange,
    disabled: loading,
  });

  const addressFieldProps = (address, name) => ({
    name,
    value: address[name],
    disabled: loading,

    onChange: (event) =>
      updateAddress(
        address.id,
        name,
        event.target.value
      ),
  });

  const contactFieldProps = (contact, name) => ({
    name,
    value: contact[name],
    disabled: loading,

    onChange: (event) =>
      updateContact(
        contact.id,
        name,
        event.target.value
      ),
  });

  const today = new Date().toLocaleDateString(
    "en-CA",
    {
      timeZone: "Asia/Kolkata",
    }
  );

  // ==========================================
  // RENDER MODAL
  // ==========================================

  return (
    <dialog
      ref={dialogRef}
      className="ar-dialog"
      aria-labelledby="ar-title"
      onCancel={(event) => {
        event.preventDefault();
        handleClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const rect =
            event.currentTarget.getBoundingClientRect();

          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          ) {
            handleClose();
          }
        }
      }}
    >
      <div className="ar-modal">

        {/* HEADER */}

        <header className="ar-header">
          <div className="ar-header-content">
            <span className="ar-eyebrow">
              LIAISON BANK AMC

              <span className="ar-eyebrow-dot" />

              PARTNER NETWORK
            </span>

            <h2 id="ar-title">
              Association Registration
            </h2>

            <p>
              Build stronger connections and grow
              together with Liaison Bank.
            </p>
          </div>

          <button
            type="button"
            className="ar-close"
            onClick={handleClose}
            disabled={loading}
            aria-label="Close registration"
          >
            ×
          </button>
        </header>

        {success ? (

          /* SUCCESS SCREEN */

          <div
            className="ar-success"
            role="status"
          >
            <div className="ar-success-icon">
              <svg
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12l4 4L19 6" />
              </svg>
            </div>

            <h3>Registration Successful!</h3>

            <p>
              Thank you for registering with
              Liaison Bank AMC. Your association
              registration has been submitted
              successfully.
            </p>

            {associationId && (
              <div className="ar-reference">
                <span>Association ID</span>

                <strong>
                  {associationId}
                </strong>
              </div>
            )}

            <button
              type="button"
              className="ar-submit"
              onClick={handleClose}
            >
              Done
            </button>
          </div>

        ) : (

          <form
            className="ar-form"
            onSubmit={handleSubmit}
          >
            <div className="ar-body">

              {/* ============================
                  PERSONAL INFORMATION
              ============================ */}

              <section className="ar-section">
                <div className="ar-section-heading">
                  <span className="ar-section-number">
                    01
                  </span>

                  <div>
                    <h3>Personal Information</h3>

                    <p>
                      Enter your personal and
                      association details.
                    </p>
                  </div>
                </div>

                <div className="ar-grid">
                  <FormField
                    label="Association Name"
                    {...fieldProps(
                      "association_name"
                    )}
                    maxLength={200}
                    full
                  />

                  <FormField
                    label="Salutation"
                    {...fieldProps("salutation")}
                    options={SALUTATIONS}
                  />

                  <FormField
                    label="Date of Birth"
                    type="date"
                    {...fieldProps(
                      "date_of_birth"
                    )}
                    max={today}
                  />

                  <FormField
                    label="First Name"
                    {...fieldProps("first_name")}
                    maxLength={100}
                  />

                  <FormField
                    label="Last Name"
                    {...fieldProps("last_name")}
                    maxLength={100}
                  />
                </div>
              </section>

              {/* ============================
                  ADDRESS INFORMATION
              ============================ */}

              <section className="ar-section">
                <div className="ar-section-heading ar-section-heading--multiple">

                  <span className="ar-section-number">
                    02
                  </span>

                  <div>
                    <h3>Address Information</h3>

                    <p>
                      Add billing, office and
                      other addresses.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="ar-add-record"
                    onClick={addAddress}
                    disabled={loading}
                  >
                    <span>+</span>
                    Add Address
                  </button>
                </div>

                <div className="ar-record-list">
                  {addresses.map(
                    (address, index) => (
                      <div
                        key={address.id}
                        className={`ar-record-card ${
                          address.is_primary_address
                            ? "is-primary"
                            : ""
                        }`}
                      >
                        <div className="ar-record-header">
                          <div className="ar-record-title">
                            <h4>
                              Address {index + 1}
                            </h4>

                            {address.is_primary_address ===
                              1 && (
                              <span className="ar-primary-badge">
                                Primary Address
                              </span>
                            )}
                          </div>

                          {addresses.length > 1 && (
                            <button
                              type="button"
                              className="ar-remove-record"
                              disabled={loading}
                              onClick={() =>
                                removeAddress(
                                  address.id
                                )
                              }
                            >
                              Remove
                            </button>
                          )}
                        </div>

                        <div className="ar-grid">

                          <FormField
                            label="Address Title"
                            {...addressFieldProps(
                              address,
                              "address_title"
                            )}
                            required={false}
                            placeholder={
                              form.association_name
                                ? `${form.association_name} - ${address.address_type}`
                                : "Association - Billing"
                            }
                          />

                          <FormField
                            label="Address Type"
                            {...addressFieldProps(
                              address,
                              "address_type"
                            )}
                            options={ADDRESS_TYPES}
                          />

                          <FormField
                            label="Address Line 1"
                            {...addressFieldProps(
                              address,
                              "address_line1"
                            )}
                            placeholder="Building, floor, street"
                            maxLength={250}
                            full
                          />

                          <FormField
                            label="Address Line 2"
                            {...addressFieldProps(
                              address,
                              "address_line2"
                            )}
                            placeholder="Locality, landmark, area"
                            required={false}
                            maxLength={250}
                            full
                          />

                          <FormField
                            label="PIN Code"
                            {...addressFieldProps(
                              address,
                              "pincode"
                            )}
                            inputMode="numeric"
                            maxLength={6}
                            pattern="[1-9][0-9]{5}"
                            placeholder="400001"
                          />

                          <FormField
                            label="City"
                            {...addressFieldProps(
                              address,
                              "city"
                            )}
                          />

                          <FormField
                            label="State"
                            {...addressFieldProps(
                              address,
                              "state"
                            )}
                          />

                          <FormField
                            label="Country"
                            {...addressFieldProps(
                              address,
                              "country"
                            )}
                            readOnly
                          />

                          <FormField
                            label="Phone Number"
                            type="tel"
                            {...addressFieldProps(
                              address,
                              "phone"
                            )}
                            required={false}
                            placeholder="+91 9876543210"
                            maxLength={19}
                            full
                          />

                        </div>

                        <label className="ar-primary-option">
                          <input
                            type="radio"
                            name="primary_address"
                            checked={
                              address.is_primary_address ===
                              1
                            }
                            disabled={loading}
                            onChange={() =>
                              setPrimaryAddress(
                                address.id
                              )
                            }
                          />

                          <span>
                            Set as primary address
                          </span>
                        </label>
                      </div>
                    )
                  )}
                </div>
              </section>

              {/* ============================
                  CONTACT INFORMATION
              ============================ */}

              <section className="ar-section">
                <div className="ar-section-heading ar-section-heading--multiple">

                  <span className="ar-section-number">
                    03
                  </span>

                  <div>
                    <h3>Contact Information</h3>

                    <p>
                      Add your association
                      contact persons.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="ar-add-record"
                    onClick={addContact}
                    disabled={loading}
                  >
                    <span>+</span>
                    Add Contact
                  </button>
                </div>

                <div className="ar-record-list">
                  {contacts.map(
                    (contact, index) => (
                      <div
                        key={contact.id}
                        className={`ar-record-card ${
                          contact.is_primary_contact
                            ? "is-primary"
                            : ""
                        }`}
                      >
                        <div className="ar-record-header">

                          <div className="ar-record-title">
                            <h4>
                              Contact {index + 1}
                            </h4>

                            {contact.is_primary_contact ===
                              1 && (
                              <span className="ar-primary-badge">
                                Primary Contact
                              </span>
                            )}
                          </div>

                          {contacts.length > 1 && (
                            <button
                              type="button"
                              className="ar-remove-record"
                              disabled={loading}
                              onClick={() =>
                                removeContact(
                                  contact.id
                                )
                              }
                            >
                              Remove
                            </button>
                          )}
                        </div>

                        <button
                          type="button"
                          className="ar-copy-details"
                          disabled={loading}
                          onClick={() =>
                            copyPersonalDetails(
                              contact.id
                            )
                          }
                        >
                          Use personal name
                        </button>

                        <div className="ar-grid">

                          <FormField
                            label="First Name"
                            {...contactFieldProps(
                              contact,
                              "first_name"
                            )}
                            maxLength={100}
                          />

                          <FormField
                            label="Last Name"
                            {...contactFieldProps(
                              contact,
                              "last_name"
                            )}
                            maxLength={100}
                          />

                          <FormField
                            label="Email Address"
                            type="email"
                            {...contactFieldProps(
                              contact,
                              "email_id"
                            )}
                            placeholder="name@example.com"
                          />

                          <FormField
                            label="Mobile Number"
                            type="tel"
                            {...contactFieldProps(
                              contact,
                              "mobile_no"
                            )}
                            maxLength={19}
                            placeholder="+91 9876543210"
                          />

                          <FormField
                            label="Designation"
                            {...contactFieldProps(
                              contact,
                              "designation"
                            )}
                            required={false}
                            placeholder="Manager, Director, etc."
                            full
                          />

                        </div>

                        <label className="ar-primary-option">
                          <input
                            type="radio"
                            name="primary_contact"
                            checked={
                              contact.is_primary_contact ===
                              1
                            }
                            disabled={loading}
                            onChange={() =>
                              setPrimaryContact(
                                contact.id
                              )
                            }
                          />

                          <span>
                            Set as primary contact
                          </span>
                        </label>
                      </div>
                    )
                  )}
                </div>
              </section>

              {/* ============================
                  KYC INFORMATION
              ============================ */}

              <section className="ar-section">
                <div className="ar-section-heading">
                  <span className="ar-section-number">
                    04
                  </span>

                  <div>
                    <h3>KYC Information</h3>

                    <p>
                      Provide identification details
                      for registration.
                    </p>
                  </div>
                </div>

                <div className="ar-grid">

                  <FormField
                    label="Aadhaar Number"
                    type="password"
                    {...fieldProps(
                      "aadhar_number"
                    )}
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={12}
                    pattern="[0-9]{12}"
                    placeholder="Enter 12-digit Aadhaar"
                  />

                  <FormField
                    label="PAN Number"
                    {...fieldProps("pan_number")}
                    autoComplete="off"
                    maxLength={10}
                    pattern="[A-Z]{5}[0-9]{4}[A-Z]"
                    placeholder="ABCDE1234F"
                  />

                </div>

                <div className="ar-security-note">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <rect
                      x="4"
                      y="10"
                      width="16"
                      height="11"
                      rx="2"
                    />

                    <path d="M8 10V6a4 4 0 0 1 8 0v4" />
                  </svg>

                  <span>
                    Your identification details are
                    collected for association
                    registration and verification.
                  </span>
                </div>
              </section>

              {/* CONSENT */}

              <label className="ar-consent">
                <input
                  type="checkbox"
                  checked={consent}
                  disabled={loading}
                  required
                  onChange={(event) =>
                    setConsent(
                      event.target.checked
                    )
                  }
                />

                <span>
                  I confirm that the information
                  provided is accurate, and I consent
                  to its processing by Liaison Bank
                  for association registration and
                  verification.
                </span>
              </label>

              {error && (
                <div
                  className="ar-error"
                  role="alert"
                >
                  {error}
                </div>
              )}

            </div>

            {/* FOOTER */}

            <footer className="ar-footer">
              <span className="ar-required">
                * Required fields
              </span>

              <div className="ar-actions">

                <button
                  type="button"
                  className="ar-cancel"
                  disabled={loading}
                  onClick={handleClose}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="ar-submit"
                  disabled={
                    loading || !consent
                  }
                >
                  {loading && (
                    <span className="ar-spinner" />
                  )}

                  {loading
                    ? "Submitting..."
                    : "Submit Registration"}
                </button>

              </div>
            </footer>
          </form>
        )}
      </div>
    </dialog>
  );
}
