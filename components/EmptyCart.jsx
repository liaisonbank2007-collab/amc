"use client";

import React from "react";
import { ShoppingBag, ArrowUpRight } from "lucide-react";

export default function EmptyCart({ styles: s, onAddItems, refreshing }) {
  return (
    <section className={s.cartSection}>
      <div className={s.ecEmpty}>
<ShoppingBag
  size={48}
  strokeWidth={1.4}
  style={{
    display: "block",
    margin: "0 auto 16px",
    color: "#a8531a",
  }}
/>        <h2 role="status">{refreshing ? "Checking your cart…" : "Your quote cart is empty"}</h2>
        <p>Add a service to set up your maintenance plan and see estimated costs.</p>
        <button type="button" className={s.ecPrimaryButton} disabled={refreshing} onClick={onAddItems}>
          Browse services <ArrowUpRight size={18}/>
        </button>
      </div>
    </section>
  );
}
