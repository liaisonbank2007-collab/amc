"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./BankAccountPaymentModal.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faCheck,
  faFileInvoice,
  faQrcode,
  faBuildingColumns,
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
const MERCHANT_QR_SRC = "/images/MerchantQRCode.png";

// Trim only empty outer pixels from the existing merchant image.
// The QR, bank branding and all detected printed content stay intact.
// If canvas cannot read the image, keep the unmodified image as a fallback.
function trimMerchantQr(image) {
  const w = image.naturalWidth;
  const h = image.naturalHeight;
  if (!w || !h || w * h > 20000000) return null;

  try {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(image, 0, 0);
    const { data } = ctx.getImageData(0, 0, w, h);
    let left = w, top = h, right = -1, bottom = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        // Ignore transparent or near-white pixels, retain dark and coloured ink.
        if (data[i + 3] > 20 &&
            Math.min(data[i], data[i + 1], data[i + 2]) < 240) {
          left = Math.min(left, x);
          right = Math.max(right, x);
          top = Math.min(top, y);
          bottom = Math.max(bottom, y);
        }
      }
    }
    if (right < left || bottom < top) return null;
    const contentW = right - left + 1;
    const contentH = bottom - top + 1;
    // Avoid changing files that already have tight framing.
    if (contentW >= w * 0.94 && contentH >= h * 0.94) return null;

    const pad = Math.max(16, Math.ceil(Math.min(contentW, contentH) * 0.09));
    const result = document.createElement("canvas");
    result.width = contentW + 2 * pad;
    result.height = contentH + 2 * pad;
    const out = result.getContext("2d");
    if (!out) return null;
    out.fillStyle = "#ffffff";
    out.fillRect(0, 0, result.width, result.height);
    // No resizing or interpolation; add white margin around the detected ink.
    out.drawImage(canvas, -left + pad, -top + pad);
    return result.toDataURL("image/png");
  } catch {
    return null;
  }
}

const getToday = () => {
  const today = new Date();
  const offset = today.getTimezoneOffset();
  return new Date(today.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
};

// Amounts are calculated in whole paise to avoid rounding differences.
function allowedInstallments(totalPaise) {
  if (totalPaise > 30000000) return [1, 2, 3];
  if (totalPaise >= 10000000) return [1, 2];
  return [1];
}

function splitInstallments(totalPaise, count) {
  // Full Payment: 100%
  if (count === 1) {
    return [totalPaise];
  }

  // 2 Installments: 50% + 50%
  if (count === 2) {
    const first = Math.floor(totalPaise / 2);
    const second = totalPaise - first;

    return [first, second];
  }

  // 3 Installments: 50% + 25% + 25%
  if (count === 3) {
    const first = Math.floor(totalPaise / 2);
    const second = Math.floor(totalPaise / 4);
    const third = totalPaise - first - second;

    return [first, second, third];
  }

  return [];
}

const money = (paise) =>
  (paise / 100).toLocaleString("en-IN", {
    style: "currency", currency: "INR",
    minimumFractionDigits: 2, maximumFractionDigits: 2,
  });

// A saved plan must come from your quotation/payment API, not localStorage.
export default function BankAccountPaymentModal(props) {
  if (!props.createdQuote) return null;
  const plan = props.createdQuote.paymentPlan;
  const key = [
    props.createdQuote.number,
    props.createdQuote.grandTotal,
    plan?.installment_count,
    plan?.verified_installments,
    plan?.pending_verification,
  ].join(":");
  return <PaymentModal key={key} {...props} />;
}

function PaymentModal({ isOpen, onClose, createdQuote }) {
  const [selectedCount, setSelectedCount] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [qrSource, setQrSource] = useState(MERCHANT_QR_SRC);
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

  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [isOpen]);

  if (!isOpen || !createdQuote || typeof document === "undefined") return null;

  const totalPaise = Math.round(Number(createdQuote.grandTotal) * 100);
  const options = allowedInstallments(totalPaise);
  const savedPlan = createdQuote.paymentPlan;
  const count = savedPlan ? Number(savedPlan.installment_count) : selectedCount;
  const verified = savedPlan ? Number(savedPlan.verified_installments) : 0;
  const pending = savedPlan?.pending_verification === true;
  const valid = Number.isSafeInteger(totalPaise) && totalPaise > 0 &&
    (!createdQuote.currency || createdQuote.currency === "INR") &&
    options.includes(count) &&
    Number.isInteger(verified) && verified >= 0 && verified <= count &&
    (!savedPlan || typeof savedPlan.pending_verification === "boolean");
  const schedule = valid ? splitInstallments(totalPaise, count) : [];
  const completed = valid && verified === count;
  const payablePaise = valid && !completed ? schedule[verified] : 0;
  const remainingPaise = schedule.slice(verified).reduce((sum, n) => sum + n, 0);
  const amount = payablePaise / 100;
  const paymentBlocked = !valid || pending || completed;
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
    if (paymentBlocked || submitted) return;
    setPaymentData({
      utr_no: "",
      amount: amount.toFixed(2),
      date: getToday(),
    });

    setShowPaymentForm(true);
    setError("");
  };

 
const submitPayment = async (e) => {
  e.preventDefault();
  setError("");

  if (paymentBlocked || submitted || submitting) return;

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
    Number(paymentData.amount) <= 0 ||
    Math.round(Number(paymentData.amount) * 100) !== payablePaise
  ) {
    setError("Payment amount must match the selected installment.");
    return;
  }

  if (!paymentData.date || paymentData.date > getToday()) {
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


          // Payment option
    payment_option: count === 1
      ? "Full Payment"
      : "Partial Payment",

        // Backend must validate and persist these fields.
        installment_count: count,
        installment_number: verified + 1,
      }),
    });

    const result = await response.json();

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
    if (result.exception || result.exc || result.success === false ||
        result.status === "error" || result.message?.status === "error" ||
        result.message?.success === false) {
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
    setError("");
    onClose();
  };


  const paidPaise = valid ? totalPaise - remainingPaise : 0;
  const futurePaise = valid ? Math.max(0, remainingPaise - payablePaise) : 0;

  const handleDialogKeys = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      handleClose();
    }
    if (e.key === "Tab" && dialogRef.current) {
      const focusable = [...dialogRef.current.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]'
      )].filter((el) => el.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const renderCopy = (key, value) => (
    <button type="button" className={styles.copy} onClick={() => handleCopy(key, value)}
      aria-label={copiedKey === key ? "Copied" : "Copy " + key}>
      <FontAwesomeIcon icon={copiedKey === key ? faCheck : faCopy} />
      <span>{copiedKey === key ? "Copied" : "Copy"}</span>
    </button>
  );


  return createPortal(
    <div className={styles.overlay} onClick={handleClose}>
      <div className={styles.modal} ref={dialogRef} role="dialog" aria-modal="true"
        aria-labelledby="amc-payment-title" onClick={(e) => e.stopPropagation()} onKeyDown={handleDialogKeys}>
        <aside className={styles.merchant}>
          <div className={styles.brand}>
            <div className={styles.brandMark}><FontAwesomeIcon icon={faFileInvoice} /></div>
            <div><strong>AMC Services</strong><span>Private Limited</span></div>
          </div>
          <div className={styles.merchantContent}>
            <div className={styles.quoteLabel}>Quotation number</div>
            <div className={styles.quoteNumber}>{quotationId || "Unavailable"}</div>
            <div className={styles.total}>
              <div className={styles.totalLabel}>{submitted ? "Amount submitted" : pending ? "Verification pending" : completed ? "Balance due" : "Amount payable"}</div>
              <div className={styles.totalValue}>
                {submitted ? money(Math.round(Number(paymentData.amount) * 100)) : !valid || pending ? "—" : money(completed ? 0 : payablePaise)}
              </div>
              <div className={styles.totalNote}>{count > 1 && valid ? `Installment ${Math.min(verified + 1, count)} of ${count}` : "Inclusive of all taxes"}</div>
            </div>
            {valid && <div className={styles.breakdown}>
              <div><span>Quotation total</span><strong>{money(totalPaise)}</strong></div>
              {paidPaise > 0 && <div><span>Verified payments</span><strong>{money(paidPaise)}</strong></div>}
              <div><span>Outstanding balance</span><strong>{money(remainingPaise)}</strong></div>
              {!paymentBlocked && count > 1 && !submitted && <div><span>Balance after payment</span><strong>{money(futurePaise)}</strong></div>}
            </div>}
            {valid && count > 1 && <div className={styles.schedule}>
              <h3>Installment schedule</h3>
              {schedule.map((part, i) => (
                <div key={i} className={`${styles.scheduleRow} ${i === verified && !pending ? styles.scheduleCurrent : ""}`}>
                  <span className={styles.scheduleDot}>{i < verified ? <FontAwesomeIcon icon={faCheck} /> : i + 1}</span>
                  <div><strong>Part {i + 1}</strong><small>{i < verified ? "Verified" : i === verified ? (pending || submitted ? "Awaiting verification" : "Pay now") : "Upcoming"}</small></div>
                  <strong>{money(part)}</strong>
                </div>
              ))}
            </div>}
            {createdQuote.pdfUrl && <a href={createdQuote.pdfUrl} target="_blank" rel="noopener noreferrer" className={styles.download}>
              <FontAwesomeIcon icon={faFilePdf} /> View quotation <FontAwesomeIcon icon={faArrowRight} />
            </a>}
          </div>
          <div className={styles.merchantFoot}><FontAwesomeIcon icon={faShieldHalved} /> <span>Transactions are verified by our accounts team.</span></div>
        </aside>
        <section className={styles.main}>
          <header className={styles.topbar}>
            <div className={styles.heading}>
              <h1 id="amc-payment-title">{submitted ? "Payment submitted" : showPaymentForm ? "Confirm payment" : "Complete your payment"}</h1>
              <p>{submitted ? "Your transaction details have been received." : showPaymentForm ? "Enter your completed transaction details." : "Select a payment plan and transfer method."}</p>
            </div>
            <button type="button" ref={closeRef} className={styles.close} aria-label="Close payment window" onClick={handleClose} disabled={submitting}><FontAwesomeIcon icon={faXmark} /></button>
          </header>

          <div className={styles.mainBody}>
            {submitted ? (
              <div className={styles.result}>
                <div className={styles.successIcon}><FontAwesomeIcon icon={faCheck} /></div>
                <h2>Details received successfully</h2>
                <p>Our team will verify the payment. This is not yet confirmation of funds received.</p>
                <div className={styles.resultDetails}>
                  <div><span>Transaction reference</span><strong>{paymentData.utr_no}</strong></div>
                  <div><span>Amount submitted</span><strong>{money(Math.round(Number(paymentData.amount) * 100))}</strong></div>
                  {count > 1 && <div><span>Installment</span><strong>{verified + 1} of {count}</strong></div>}
                </div>
                {count > 1 && verified + 1 < count && <p>Reopen your quotation after verification to pay the next installment.</p>}
              </div>
            ) : paymentBlocked ? (
              <div className={styles.result} role="status">
                <div className={styles.statusIcon}><FontAwesomeIcon icon={completed ? faCheck : faCircleInfo} /></div>
                <h2>{!valid ? "Payment unavailable" : completed ? "Payment complete" : "Verification pending"}</h2>
                <p>{!valid ? "Refresh the quotation or contact our team." : completed ? "All payments have been verified." : "Please wait for our team to verify your previous transaction before transferring again."}</p>
              </div>
            ) : showPaymentForm ? (
              <form id="amc-payment-form" className={styles.form} onSubmit={submitPayment}>
                <div className={styles.confirmAmount}>
                  <span className={styles.confirmIcon}><FontAwesomeIcon icon={faReceipt} /></span>
                  <div><span>{count === 1 ? "Full quotation payment" : `Installment ${verified + 1} of ${count}`}</span><strong>{money(payablePaise)}</strong></div>
                </div>
                <label className={styles.field}>Transaction reference / UTR <span>*</span>
                  <input name="utr_no" type="text" value={paymentData.utr_no} onChange={handleChange} placeholder="Enter reference number" autoComplete="off" required disabled={submitting} />
                </label>
                <label className={styles.field}>Payment date <span>*</span>
                  <input name="date" type="date" value={paymentData.date} onChange={handleChange} max={getToday()} required disabled={submitting} />
                </label>
                <div className={styles.notice}><FontAwesomeIcon icon={faCircleInfo} /> <span>The submitted amount must match your actual transfer. Contact our team if it differs.</span></div>
                {error && <div className={styles.error} role="alert"><FontAwesomeIcon icon={faCircleExclamation} /> {error}</div>}
              </form>
            ) : (
              <>
                <div className={styles.group}>
                  <div className={styles.groupLabel}><h2>Payment plan</h2>{savedPlan && <span>Selected plan</span>}</div>
                  <div className={styles.plans} role="group" aria-label="Payment plan" style={{"--plan-columns": savedPlan ? 1 : options.length}}>
                    {(savedPlan ? [count] : options).map((n) => (
                      <button key={n} type="button" aria-pressed={count === n} disabled={Boolean(savedPlan)}
                        className={`${styles.plan} ${count === n ? styles.planActive : ""}`}
                        onClick={() => { setSelectedCount(n); setError(""); }}>
                        <span className={styles.radio} />
<span>
  <strong>
    {n === 1 ? "Full Payment" : `${n} Installments`}
  </strong>

  <small>
    {n === 1
      ? "100% Payment"
      : n === 2
        ? "50% + 50%"
        : "50% + 25% + 25%"}
  </small>

  <small>
    Pay {money(splitInstallments(totalPaise, n)[0])}
  </small>
</span>                      </button>
                    ))}
                  </div>
                </div>
                <div className={styles.group}>
                  <div className={styles.groupLabel}><h2>Payment method</h2></div>
                  <div className={styles.tabs} role="group" aria-label="Payment method">
                    <button type="button" className={paymentMethod === "upi" ? styles.tabActive : ""} aria-pressed={paymentMethod === "upi"} onClick={() => handlePaymentMethod("upi")}>
                      <FontAwesomeIcon icon={faQrcode} /> <span>UPI / QR</span>
                    </button>
                    <button type="button" className={paymentMethod === "neft" ? styles.tabActive : ""} aria-pressed={paymentMethod === "neft"} onClick={() => handlePaymentMethod("neft")}>
                      <FontAwesomeIcon icon={faBuildingColumns} /> <span>Bank transfer</span>
                    </button>
                  </div>
                  {paymentMethod === "upi" ? (
                    <div className={styles.methodPanel}>
                      <div className={styles.qr}>
                        <div className={styles.qrImage}>
                          <img
                            src={qrSource}
                            alt="Merchant UPI QR code"
                            onLoad={(event) => {
                              if (qrSource !== MERCHANT_QR_SRC) return;
                              const trimmed = trimMerchantQr(event.currentTarget);
                              if (trimmed) setQrSource(trimmed);
                            }}
                          />
                        </div>
                        <span>Scan with any UPI app</span>
                      </div>
                      <div className={styles.upiContent}>
                        <h3>Scan &amp; pay</h3>
                        <p>Enter <strong>{money(payablePaise)}</strong> in your UPI app.</p>
                        <div className={styles.copyField}><div><small>UPI ID</small><strong>{BANK_DETAILS.upiId}</strong></div>{renderCopy("upiId", BANK_DETAILS.upiId)}</div>
                        <a href={upiDeepLink} className={styles.outline}><FontAwesomeIcon icon={faMobileScreenButton} /> Open UPI app <FontAwesomeIcon icon={faArrowRight} /></a>
                        <div className={styles.upiApps}>Google Pay · PhonePe · Paytm</div>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.bankPanel}>
                      <p>Transfer <strong>{money(payablePaise)}</strong> to the account below.</p>
                      {copyableFields.map((field) => (
                        <div key={field.key} className={styles.bankRow}><div><small>{field.label}</small><strong>{field.value}</strong></div>{renderCopy(field.key, field.value)}</div>
                      ))}
                    </div>
                  )}
                  <div className={styles.notice}><FontAwesomeIcon icon={faShieldHalved} /><span>Verify the beneficiary name and amount before transferring.</span></div>
                  {error && <div className={styles.error} role="alert"><FontAwesomeIcon icon={faCircleExclamation} /> {error}</div>}
                </div>
              </>
            )}
          </div>

          <footer className={styles.footer}>
            {submitted || paymentBlocked ? (
              <button type="button" className={styles.primary} onClick={handleClose}>Done <FontAwesomeIcon icon={faArrowRight} /></button>
            ) : showPaymentForm ? (
              <>
                <button type="button" className={styles.back} disabled={submitting} onClick={() => {setShowPaymentForm(false);setError("");}}><FontAwesomeIcon icon={faArrowLeft} /> Back</button>
                <button type="submit" form="amc-payment-form" className={styles.primary} disabled={submitting}>
                  {submitting ? <><FontAwesomeIcon icon={faSpinner} spin /> Submitting…</> : <>Submit payment details <FontAwesomeIcon icon={faArrowRight} /></>}
                </button>
              </>
            ) : (
              <button type="button" className={styles.primary} onClick={openPaymentForm}>I've made the payment <FontAwesomeIcon icon={faArrowRight} /></button>
            )}
          </footer>
        </section>
      </div>
    </div>,
    document.body
  );
}
