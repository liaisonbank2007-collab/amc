"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, Plus } from "lucide-react";

export default function CartHero({ styles: s, cartLength, onAddItems, onRefreshItems, refreshing = false }) {
  return (
    <header className={s.ecHeader}>
      <div className={s.ecNav}>
        <Link href="/" className={s.ecBack}><ArrowLeft size={17}/> Continue browsing</Link>
        <ol className={s.ecSteps} aria-label="Checkout progress">
          {["Cart", "Quotation", "Payment"].map((step, i) =>
            <li key={step} aria-current={i === 0 ? "step" : undefined}><span>{i+1}</span>{step}</li>
          )}
        </ol>
      </div>
      <div className={s.ecHeaderRow}>
        <div>
          <h1>My <span>quote cart</span></h1>
          <p>{cartLength ? "Review your services and choose a contract duration." : "Choose AMC services for your property."}</p>
        </div>
        <div className={s.ecHeaderActions}>
          <button type="button" className={s.ecTextButton} onClick={onRefreshItems}
            disabled={refreshing || !onRefreshItems} aria-busy={refreshing}>
            <RefreshCw size={16}/>{refreshing ? "Refreshing…" : "Refresh"}
          </button>
          {cartLength > 0 && <button type="button" className={s.ecAdd} onClick={onAddItems}
            disabled={refreshing}><Plus size={18}/> Add services</button>}
        </div>
      </div>
    </header>
  );
}
