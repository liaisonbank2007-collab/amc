"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Download, Plus, ShoppingCart } from "lucide-react";
import { inr } from "../lib/format";

export default function QuoteSuccess({
  styles: s, createdQuote, onBackToCart, onAddServices,
}) {
  const q = createdQuote || {};
  const total = q.grandTotal != null && q.grandTotal !== "" && Number.isFinite(Number(q.grandTotal))
    ? inr(Number(q.grandTotal), q.currency || "INR") : "—";
  const filename = String(q.number || "quotation").replace(/[\\/]/g, "-") + ".pdf";

  return (
    <section className={s.cartSection} aria-labelledby="quote-ready">
      <div className={s.quoteSuccess}>
        <div className={s.quoteSuccess__hero}>
          <div className={s.quoteSuccess__check} aria-hidden="true">
            <Check size={28} strokeWidth={2.5}/>
          </div>
          <span className={s.quoteSuccess__eyebrow}>Request confirmed</span>
          <h2 id="quote-ready" className={s.quoteSuccess__title}>
            Your quotation is <span>ready.</span>
          </h2>
          <p className={s.quoteSuccess__sub}>
            Our team will follow up within 24 hours. You can add services for another quotation or return to your cart.
          </p>
          <div className={s.quoteSuccess__actions}>
            <button type="button" onClick={onAddServices} className={s.ecPrimaryButton}>
              <Plus size={18} aria-hidden="true"/> Add services
            </button>
            <button type="button" onClick={onBackToCart} className={s.ecAdd}>
              <ShoppingCart size={17} aria-hidden="true"/> Back to cart
            </button>
          </div>
          <div className={s.quoteSuccess__actions}>
            <Link href="/" className={s.ecBack}>
              <ArrowLeft size={16} aria-hidden="true"/> Back to AMC Services
            </Link>
          </div>
        </div>
        <aside className={s.quoteSuccess__card} aria-label="Quotation summary">
          <div className={s.quoteSuccess__cardGlow} aria-hidden="true"/>
          <header className={s.quoteSuccess__cardHead}>
            <span className={s.quoteSuccess__cardEyebrow}>
              <span className={s.quoteSuccess__cardDot}/> Quotation
            </span>
            <h3>{q.number || "—"}</h3>
          </header>
          <div className={s.quoteSuccess__cardBody}>
            {[["Customer", q.customer], ["Duration", q.duration], ["Price list", q.priceList], ["Source", "Website"]]
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label} className={s.quoteSuccess__cardRow}>
                  <span>{label}</span><strong>{value}</strong>
                </div>
              ))}
          </div>
          <div className={s.quoteSuccess__cardTotal}>
            <div><span>Grand total</span><small>Incl. applicable taxes</small></div>
            <strong>{total}</strong>
          </div>
          {q.pdfUrl ? (
            <a href={q.pdfUrl} target="_blank" rel="noopener noreferrer"
              download={filename} className={s.quoteSuccess__cardCta}>
              <Download size={17} aria-hidden="true"/> Download quotation PDF
            </a>
          ) : (
            <div className={s.quoteSuccess__pending}>PDF will be emailed shortly</div>
          )}
          {q.viewUrl && (
            <a href={q.viewUrl} target="_blank" rel="noopener noreferrer" className={s.ecBack}>
              View quotation online <ArrowUpRight size={16} aria-hidden="true"/>
            </a>
          )}
          <ul className={s.quoteSuccess__trust}>
            <li><Check size={14} aria-hidden="true"/> Valid for 30 days</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
