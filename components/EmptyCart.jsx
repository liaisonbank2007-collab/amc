"use client";
import React from "react";
import Link from "next/link";

export default function EmptyCart({ styles, onAddItems, refreshing = false }) {
  return (
    <section className={styles.cartSection}>
      <div className={styles.ecEmpty} aria-busy={refreshing}>
        <div className={styles.ecEmptyIcon} aria-hidden="true">{refreshing ? <span className={styles.spinner}/> : "🛒"}</div>
        <h2>{refreshing ? "Refreshing your cart…" : "Your cart is empty"}</h2>
        <p>{refreshing ? "Checking your saved services." : "Choose maintenance services to build your AMC quotation."}</p>
        <button type="button" className={styles.ecPrimaryButton} onClick={onAddItems} disabled={refreshing}>Explore AMC services</button>
        <Link className={styles.ecBack} href="/">Continue browsing</Link>
      </div>
    </section>
  );
}
