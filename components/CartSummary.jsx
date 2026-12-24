"use client";

import React from "react";
import { ArrowRight, FileText } from "lucide-react";
import { inr, prettyName } from "../lib/format";
import { lineTotal, getScaledVisits, durationValueToMonths } from "../lib/calculations";
import { hasVisitControl, hasUnitControl } from "../lib/visibility";

export default function CartSummary({
  styles: s, cart = [], cartLength = 0, subtotal = 0,
  currency = "INR", payableCount = 0, onRequestCount = 0,
  totalDiscount = 0, onRequestQuote, refreshing = false,
}) {
  const lines = Array.isArray(cart) ? cart : [];
  const money = amount => inr(amount, currency);
  // Read the existing pricing helper, once for each parent package.
  // Individual line prices below are for presentation only, not added again.
  const groups = lines.map(parent => {
    const duration = parent.selectedDuration || "12 Months";
    const pricing = lineTotal(parent, duration);
    const entries = [parent, ...(parent.subItems || [])].map((item, index) => {
      const individual = lineTotal({ ...item, subItems: [] }, duration);
      const charges = individual.subtotal - individual.certCharge;
      const details = [];
      if (hasVisitControl(item)) {
        const visits = getScaledVisits(item, duration);
        details.push(`${visits} ${visits === 1 ? "visit" : "visits"}`);
      }
      if (hasUnitControl(item)) details.push(`${(Number(item.units) || 1).toLocaleString("en-IN")} ${item.uom || item.stock_uom || "Nos"}`);
      if (index === 0) {
        const months = durationValueToMonths(duration);
        details.push(`${months} ${months === 1 ? "month" : "months"}`);
      }
      return { item, charges, details, additional: index > 0, testing: individual.certCharge };
    });
    return { parent, pricing, entries };
  });
  const testing = groups.reduce((sum, group) => sum + group.pricing.certCharge, 0);
  const discount = groups.length
    ? groups.reduce((sum, group) => sum + group.pricing.discountAmount, 0)
    : Number(totalDiscount) || 0;
  const net = groups.length
    ? groups.reduce((sum, group) => sum + group.pricing.total, 0)
    : Number(subtotal) || 0;
  const hasPayable = groups.length
    ? groups.some(group => group.pricing.hasPayable)
    : payableCount > 0 || net > 0;
  const count = groups.reduce((sum, group) => sum + group.entries.length, 0) || cartLength;
  const requestCount = groups.length
    ? groups.reduce((sum, group) => sum + group.entries.filter(entry => entry.charges <= 0).length, 0)
    : onRequestCount;

  return (
    <aside className={s.ecSummaryColumn} aria-label="Quotation summary">
      <section className={`${s.ecSummary} ${s.ecCleanSummary}`}>
        <header className={s.ecCleanSummaryHeader}>
          <span className={s.ecCleanSummaryIcon}><FileText size={21}/></span>
          <div><h2>Quote summary</h2><small>{count} selected {count === 1 ? "service" : "services"}</small></div>
        </header>

        <div className={s.ecCleanSummaryLines}>
          {groups.map(({ parent, entries }) => (
            <div key={parent.item_code} className={s.ecCleanSummaryGroup}>
              {entries.map(({ item, charges, details, additional }, index) => (
                <div key={`${item.item_code}-${index}`} className={s.ecCleanSummaryLine} data-additional={additional}>
                  <div>
                    <strong>{prettyName(item.item_name || item.item_code || "AMC service")}</strong>
                    <small>{[additional ? "Additional service" : null, ...details].filter(Boolean).join(" · ")}</small>
                  </div>
                  <strong>{charges > 0 ? money(charges) : "On request"}</strong>
                </div>
              ))}
            </div>
          ))}
          {!groups.length && cartLength > 0 && <div className={s.ecCleanSummaryLine}><span>Selected services</span><strong>{hasPayable ? money(net + discount) : "On request"}</strong></div>}
        </div>

        <dl className={s.ecCleanSummaryFees}>
          {testing > 0 && <div><dt>Testing / certification</dt><dd>{money(testing)}</dd></div>}
          {discount > 0 && <div><dt>Contract discount</dt><dd className={s.ecDiscount}>−{money(discount)}</dd></div>}
          <div><dt>GST &amp; applicable taxes</dt><dd>Calculated in quote</dd></div>
        </dl>

        <div className={s.ecCleanEstimate} aria-live="polite">
          <span>Estimated total</span>
          <strong>{hasPayable ? money(net) : "On request"}</strong>
          <small>{hasPayable ? "Excludes applicable taxes" : "Pricing will be confirmed in your quotation."}</small>
          {requestCount > 0 && hasPayable && <small>{requestCount} {requestCount === 1 ? "service is" : "services are"} priced on request and not fully included in this estimate.</small>}
        </div>
        <button type="button" className={s.ecPrimaryButton} onClick={onRequestQuote}
          disabled={refreshing || count === 0}>
          {refreshing ? "Updating cart…" : "Generate quotation"} <ArrowRight size={19}/>
        </button>
      </section>
    </aside>
  );
}
