"use client";

import React, { useState } from "react";
import styles from "./BankAccountPaymentModal.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faCheck,
  faFileInvoice,
  faQrcode,
  faBuildingColumns,
  faChevronRight,
  faReceipt,
  faSpinner,
  faArrowRight,
  faArrowLeft,
  faCopy,
  faMobileScreenButton,
  faShieldHalved,
  faCircleInfo,
  faCircleExclamation,
  faFilePdf,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";

const BANK_DETAILS = {
  accountName: "AMC SERVICES PRIVATE LIMITED",
  bankName: "IDFC FIRST Bank",
  accountNumber: "10316842232",
  ifsc: "IDFB0040149",
  branch: "Khar West",
  upiId: "amc@idfcbank",
};

const SALES_ORDER_API = `${(process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/+$/, "")}/amc/update-quotation-payment`;
const getToday = () => {
  const today = new Date();
  const offset = today.getTimezoneOffset();
  return new Date(today.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
};

export default function BankAccountPaymentModal({
  isOpen,
  onClose,
  createdQuote,
}) {
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [copiedKey, setCopiedKey] = useState(null);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const [paymentData, setPaymentData] = useState({
    utr_no: "",
    amount: "",
    date: getToday(),
  });

  if (!isOpen || !createdQuote) return null;

  const amount = Number(createdQuote.grandTotal || 0);
  const currency = createdQuote.currency === "INR" ? "₹" : "";

  const quotationId = createdQuote.number;

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setError("Unable to copy. Please copy the value manually.");
    }
  };

  const copyableFields = [
    { key: "accountName", label: "Account Name", value: BANK_DETAILS.accountName },
    { key: "bankName", label: "Bank", value: BANK_DETAILS.bankName },
    { key: "branch", label: "Branch", value: BANK_DETAILS.branch },
    { key: "accountNumber", label: "Account Number", value: BANK_DETAILS.accountNumber },
    { key: "ifsc", label: "IFSC Code", value: BANK_DETAILS.ifsc },
  ];

  const upiDeepLink = `upi://pay?pa=${encodeURIComponent(
    BANK_DETAILS.upiId
  )}&pn=${encodeURIComponent(
    BANK_DETAILS.accountName
  )}&am=${amount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(
    `Quotation ${quotationId}`
  )}`;

  const handlePaymentMethod = (method) => {
    setPaymentMethod(method);
    setShowPaymentForm(false);
    setError("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPaymentData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const openPaymentForm = () => {
    setPaymentData({
      utr_no: "",
      amount: amount.toString(),
      date: getToday(),
    });

    setShowPaymentForm(true);
    setError("");
  };

 
const submitPayment = async (e) => {
  e.preventDefault();
  setError("");

  if (!quotationId) {
    setError("Quotation ID is missing.");
    return;
  }

  if (!paymentData.utr_no.trim()) {
    setError("Please enter your UTR / Transaction Reference Number.");
    return;
  }

  if (
    !paymentData.amount ||
    !Number.isFinite(Number(paymentData.amount)) ||
    Number(paymentData.amount) <= 0
  ) {
    setError("Please enter a valid payment amount.");
    return;
  }

  if (!paymentData.date) {
    setError("Please select the payment date.");
    return;
  }

  try {
    setSubmitting(true);

    const response = await fetch(SALES_ORDER_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        quotation_id: quotationId,
        utr_no: paymentData.utr_no.trim(),
        amount: Number(paymentData.amount),
        date: paymentData.date,
      }),
    });

    const result = await response.json();

    console.log("Payment API Status:", response.status);
    console.log("Payment API Response:", result);

    if (!response.ok) {
      const errorMessage =
        typeof result.message === "string"
          ? result.message
          : result.message?.message ||
            result.message?.frappeResponse?.message ||
            result.message?.frappeResponse?.exception ||
            result.error ||
            "Unable to submit payment details.";

      throw new Error(errorMessage);
    }

    // Check for Frappe-level errors if returned in the response.
    if (result.exception || result.exc) {
      throw new Error(
        result.message?.message ||
        result.message ||
        "Frappe could not process the payment."
      );
    }

    // API succeeded
    setSubmitted(true);
    setShowPaymentForm(false);

  } catch (err) {
    console.error("Payment Submission Error:", err);
    setError(
      err.message || "Something went wrong. Please try again."
    );
  } finally {
    setSubmitting(false);
  }
};


  const handleClose = () => {
    if (submitting) return;

    setShowPaymentForm(false);
    setSubmitted(false);
    setError("");
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={handleClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Quotation payment"
      >
        {/* HEADER */}
        <div className={styles.topBar}>
          <div className={styles.brandLine}>
            <span className={styles.brandDot} />
          </div>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={handleClose}
            aria-label="Close"
            disabled={submitting}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* SUCCESS SCREEN */}
        {submitted ? (
          <div className={styles.successScreen}>
            <div className={styles.successIcon}>
              <FontAwesomeIcon icon={faCheck} />
            </div>

            <h2>Payment Details Submitted!</h2>

            <p>
              Your payment information has been submitted successfully.
              Our team will verify your transaction.
            </p>

            <div className={styles.successReference}>
              <span>Quotation ID</span>
              <strong>{quotationId}</strong>
              <span>UTR Number</span>
              <strong>{paymentData.utr_no}</strong>
              <span>Amount Submitted</span>
              <strong>
                ₹{Number(paymentData.amount).toLocaleString("en-IN")}
              </strong>
            </div>

            <button
              type="button"
              className={styles.btnPrimary}
              onClick={handleClose}
            >
              Done <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        ) : (
          <>
            {/* MAIN BODY */}
            <div className={styles.body}>
              {/* LEFT PANEL */}
              <aside className={styles.receiptPanel}>
                <div className={styles.statusRow}>
                  <div className={styles.statusIcon}>
                    <FontAwesomeIcon icon={faFileInvoice} />
                  </div>

                  <div className={styles.statusText}>
                    <strong>Quotation Created</strong>
                    <span>
                      {showPaymentForm
                        ? "Enter your transaction details"
                        : "Complete your payment"}
                    </span>
                  </div>
                </div>

                <div className={styles.receiptTitle}>Quotation</div>

                <h3 className={styles.receiptNumber}>{quotationId}</h3>

                {/* PAYMENT METHOD OPTIONS */}
                {!showPaymentForm && (
                  <div className={styles.paymentOptions}>
                    <h4>Select Payment Method</h4>

                    <button
                      type="button"
                      className={`${styles.paymentOption} ${
                        paymentMethod === "upi" ? styles.activeOption : ""
                      }`}
                      onClick={() => handlePaymentMethod("upi")}
                    >
                      <span className={styles.optionIcon}>
                        <FontAwesomeIcon icon={faQrcode} />
                      </span>

                      <span className={styles.optionText}>
                        <strong>UPI / Scan QR</strong>
                        <small>GPay, PhonePe, Paytm</small>
                      </span>

                      <FontAwesomeIcon icon={faChevronRight} />
                    </button>

                    <button
                      type="button"
                      className={`${styles.paymentOption} ${
                        paymentMethod === "neft" ? styles.activeOption : ""
                      }`}
                      onClick={() => handlePaymentMethod("neft")}
                    >
                      <span className={styles.optionIcon}>
                        <FontAwesomeIcon icon={faBuildingColumns} />
                      </span>

                      <span className={styles.optionText}>
                        <strong>NEFT / RTGS</strong>
                        <small> Bank transfer</small>
                      </span>

                      <FontAwesomeIcon icon={faChevronRight} />
                    </button>
                  </div>
                )}

                <div className={styles.amountBlock}>
                  <div className={styles.amountCaption}>Total Payable</div>

                  <div className={styles.amountFigure}>
                    {currency}
                    {amount.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </div>

                  <div className={styles.amountNote}>Inclusive of all taxes</div>
                </div>
              </aside>

              {/* RIGHT PANEL */}
              <section className={styles.bankPanel}>
                {showPaymentForm ? (
                  /* PAYMENT CONFIRMATION FORM */
                  <div className={styles.confirmationPanel}>
                    <div className={styles.panelHeading}>
                      <div className={styles.optionIcon}>
                        <FontAwesomeIcon icon={faReceipt} />
                      </div>

                      <div>
                        <h3>Payment Confirmation</h3>
                        <p>Enter your completed transaction details.</p>
                      </div>
                    </div>

                    <form className={styles.paymentForm} onSubmit={submitPayment}>
                      <div className={styles.formGroup}>
                        <label>Quotation ID</label>
                        <input type="text" value={quotationId} readOnly />
                      </div>

                      <div className={styles.formGroup}>
                        <label>UTR / Transaction Reference Number *</label>
                        <input
                          type="text"
                          name="utr_no"
                          value={paymentData.utr_no}
                          onChange={handleChange}
                          placeholder="Enter UTR number"
                          required
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label>Amount Paid (₹) *</label>
                        <input
                          type="number"
                          name="amount"
                          value={paymentData.amount}
                          onChange={handleChange}
                          placeholder="Enter amount"
                          min="0.01"
                          step="0.01"
                          required
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label>Payment Date *</label>
                        <input
                          type="date"
                          name="date"
                          value={paymentData.date}
                          onChange={handleChange}
                          max={getToday()}
                          required
                        />
                      </div>

                      {error && (
                        <div className={styles.errorMessage}>
                          <FontAwesomeIcon icon={faCircleExclamation} />
                          {error}
                        </div>
                      )}

                      <button
                        type="submit"
                        className={styles.btnPrimary}
                        disabled={submitting}
                      >
                        {submitting ? (
                          <>
                            <FontAwesomeIcon icon={faSpinner} spin />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Payment Details
                            <FontAwesomeIcon icon={faArrowRight} />
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        className={styles.backButton}
                        onClick={() => {
                          setShowPaymentForm(false);
                          setError("");
                        }}
                        disabled={submitting}
                      >
                        <FontAwesomeIcon icon={faArrowLeft} />
                        Back to Payment
                      </button>
                    </form>
                  </div>
                ) : paymentMethod === "upi" ? (
                  /* UPI PAYMENT */
                  <div className={styles.qrSection}>
                    <div className={styles.qrHeader}>
                      <h4 className={styles.sectionTitle}>Pay via UPI</h4>

                      <span className={styles.qrBadge}>
                        <FontAwesomeIcon icon={faBolt} /> Instant
                      </span>
                    </div>

                    <p className={styles.sectionSubtitle}>
                      Scan the QR code using GPay, PhonePe, Paytm or BHIM.
                    </p>

                    <div className={styles.qrCard}>
                      <img
                        src="/images/MerchantQRCode.png"
                        alt="UPI payment QR code"
                        className={styles.qrImage}
                      />
                    </div>

                    <div className={styles.upiRow}>
                      <div className={styles.upiInfo}>
                        <span className={styles.upiLabel}>UPI ID</span>
                        <span className={styles.upiValue}>
                          {BANK_DETAILS.upiId}
                        </span>
                      </div>

                      <button
                        type="button"
                        className={styles.upiCopyBtn}
                        onClick={() => handleCopy("upiId", BANK_DETAILS.upiId)}
                      >
                        <FontAwesomeIcon
                          icon={copiedKey === "upiId" ? faCheck : faCopy}
                        />
                        {copiedKey === "upiId" ? "Copied" : "Copy"}
                      </button>
                    </div>

                    <a href={upiDeepLink} className={styles.upiPayBtn}>
                      <FontAwesomeIcon icon={faMobileScreenButton} />
                      Pay ₹{amount.toLocaleString("en-IN")} via UPI App
                    </a>

                    <div className={styles.paymentHint}>
                      <FontAwesomeIcon icon={faShieldHalved} />
                      Verify the beneficiary name and amount before paying.
                    </div>
                  </div>
                ) : (
                  /* NEFT / IMPS PAYMENT */
                  <div className={styles.neftSection}>
                    <div className={styles.qrHeader}>
                      <h4 className={styles.sectionTitle}>
                        Bank Account Details
                      </h4>
                  
                      <span className={styles.qrBadge}>NEFT / RTGS</span>
                    </div>

                    <p className={styles.sectionSubtitle}>
                      Transfer the amount to our bank account.
                      Tap any field to copy.
                    </p>

                    <div className={styles.detailList}>
                      {copyableFields.map((field) => (
                        <button
                          type="button"
                          key={field.key}
                          className={styles.detailRow}
                          onClick={() => handleCopy(field.key, field.value)}
                        >
                          <div className={styles.detailMeta}>
                            <div className={styles.detailLabel}>
                              {field.label}
                            </div>
                            <div className={styles.detailValue}>
                              {field.value}
                            </div>
                          </div>

                          <div
                            className={`${styles.copyIcon} ${
                              copiedKey === field.key ? styles.copied : ""
                            }`}
                          >
                            <FontAwesomeIcon
                              icon={copiedKey === field.key ? faCheck : faCopy}
                            />
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className={styles.paymentHint}>
                      <FontAwesomeIcon icon={faCircleInfo} />
                      Please verify the account details before transferring.
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* FOOTER */}
            {!showPaymentForm && (
              <div className={styles.footer}>
                <span className={styles.footerNote}>
                  Thank you for choosing Liaison Bank.
                </span>

                <div className={styles.footerActions}>
                  {createdQuote.pdfUrl && (
                    <a
                      href={createdQuote.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnGhost}
                    >
                      <FontAwesomeIcon icon={faFilePdf} />
                      Download Quotation
                    </a>
                  )}

                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={openPaymentForm}
                  >
                    I've Made the Payment
                    <FontAwesomeIcon icon={faArrowRight} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}