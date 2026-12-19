"use client";
import React from "react";
import { inr } from "../lib/format";

export default function CartSummary({
  styles, cartLength, subtotal, currency, payableCount = 0,
  onRequestCount = 0, totalVisits, totalUnits, totalDiscount = 0,
  onRequestQuote, refreshing = false,
}) {
  const net = Number(subtotal) || 0;
  const discount = Math.max(0, Number(totalDiscount) || 0);
  const gross = net + discount; // Parent's subtotal is already discounted.
  const money = (amount) => inr(amount, currency);
  const displayTotal = payableCount > 0 ? money(net) : "On request";
  return (
    <aside className={styles.ecSummaryColumn} aria-label="Quotation summary">
      <section className={styles.ecSummary}>
        <header className={styles.ecSummaryHead}>
          <h2>Price details</h2>
          <span>{cartLength} selected</span>
        </header>
        <div className={styles.ecSummaryBody}>
          <dl className={styles.ecSummaryRows}>
            <div><dt>Price ({payableCount} priced item{payableCount === 1 ? "" : "s"})</dt><dd>{payableCount ? money(gross) : "—"}</dd></div>
            {discount > 0 && <div><dt>Contract discount</dt><dd className={styles.ecDiscount}>−{money(discount)}</dd></div>}
            {onRequestCount > 0 && <div><dt>Items on request</dt><dd>{onRequestCount}</dd></div>}
            <div><dt>Taxes &amp; fees</dt><dd className={styles.ecMuted}>In quotation</dd></div>
          </dl>
          <div className={styles.ecSummaryTotal} aria-live="polite">
            <span>Estimated total</span><strong>{displayTotal}</strong>
          </div>
          {discount > 0 && <p className={styles.ecSavings}>You save {money(discount)} on priced items.</p>}
          <p className={styles.ecSummaryNote}>Excludes applicable taxes{onRequestCount > 0 ? " and items priced on request" : ""}. Final amount is shown in your quotation.</p>
          <button type="button" className={styles.ecPrimaryButton} onClick={onRequestQuote} disabled={refreshing}>
            Generate quotation <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
      <section className={styles.ecCoverage} aria-label="Contract coverage">
        <h3>Contract coverage</h3>
        <div><span>Total visits</span><strong>{totalVisits ?? 0}</strong></div>
        <div><span>Total units</span><strong>{totalUnits ?? 0}</strong></div>
      </section>
      <p className={styles.ecCheckoutNote}>Review your quotation before making payment.</p>
    </aside>
  );
}
