"use client";

import React from "react";
import { ArrowRight, CalendarDays, Layers, FileText } from "lucide-react";
import { inr } from "../lib/format";

export default function CartSummary({
  styles: s, cartLength, subtotal, currency, payableCount = 0, onRequestCount = 0,
  totalVisits, totalUnits, totalDiscount = 0, onRequestQuote, refreshing = false,
}) {
  const net = Number(subtotal) || 0;
  const discount = Math.max(0, Number(totalDiscount) || 0);
  const money = amount => inr(amount, currency);
  return (
    <aside className={s.ecSummaryColumn} aria-label="Quotation summary">
      <section className={s.ecSummary}>
        <div className={s.ecEyebrow}><FileText size={16}/> Quote summary</div>
        <dl className={s.ecSummaryRows}>
          <div><dt>Services selected</dt><dd>{cartLength}</dd></div>
          <div><dt>Priced items ({payableCount})</dt><dd>{payableCount ? money(net + discount) : "—"}</dd></div>
          {discount > 0 && <div><dt>Contract discount</dt><dd className={s.ecDiscount}>−{money(discount)}</dd></div>}
          {onRequestCount > 0 && <div><dt>Price on request</dt><dd>{onRequestCount}</dd></div>}
          <div><dt>Taxes &amp; fees</dt><dd>Calculated in quote</dd></div>
        </dl>
        <div className={s.ecCoverage}>
          <div><CalendarDays size={17}/> Visits <b>{totalVisits ?? 0}</b></div>
          <div><Layers size={17}/> Units <b>{totalUnits ?? 0}</b></div>
        </div>
        <div className={s.ecSummaryTotal} aria-live="polite">
          Estimated total
          <strong>{payableCount ? money(net) : "On request"}</strong>
        </div>
        <p>{payableCount ? <>Estimate excludes taxes{onRequestCount > 0 && " and items priced on request"}.</> : "Pricing will be confirmed in your quotation."}</p>
        <button type="button" className={s.ecPrimaryButton} onClick={onRequestQuote} disabled={refreshing}>
          Generate quotation <ArrowRight size={19}/>
        </button>
      </section>
    </aside>
  );
}
