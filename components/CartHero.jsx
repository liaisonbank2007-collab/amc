"use client";
import React from "react";
import Link from "next/link";

export default function CartHero({ styles, cartLength, onAddItems, onRefreshItems, refreshing = false }) {
  return (
    <header className={styles.ecHeader}>
      <Link href="/" className={styles.ecBack}>← Continue browsing</Link>
      <div className={styles.ecHeaderRow}>
        <div>
          <h1>My Quote Cart <span>({cartLength})</span></h1>
          <p>Customize your AMC services before generating a quotation.</p>
        </div>
        <div className={styles.ecHeaderActions}>
          <button type="button" className={styles.ecTextButton}
            onClick={onRefreshItems} disabled={refreshing || !onRefreshItems}
            aria-busy={refreshing}>{refreshing ? "Refreshing…" : "↻ Refresh"}</button>
          <button type="button" className={styles.ecOutlineButton}
            onClick={onAddItems} disabled={refreshing}>+ Add services</button>
        </div>
      </div>
      <ol className={styles.ecSteps} aria-label="Checkout progress">
        <li aria-current="step"><span>1</span> Cart</li>
        <li><span>2</span> Quotation</li>
        <li><span>3</span> Payment</li>
      </ol>
    </header>
  );
}
