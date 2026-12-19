// components/CartItem.jsx
"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import { inr, prettyName } from "../lib/format";
import {
  hasVisitControl,
  hasUnitControl,
  hasQtyControls,
} from "../lib/visibility";
import {
  lineTotal,
  durationValueToMonths,
  getMaxVisits,
  getScaledVisits,
  hasVisitCap,
  MIN_DISCOUNT_MONTHS,
  getDurationOptionsForItem,
    hasCertificationCharge,        // NEW
  getCertificationChargeAmount,  // NEW
} from "../lib/calculations";
import QtyStepper from "./QtyStepper";
import SubItem from "./SubItem";

export default function CartItem({
  styles,
  item: it,
  image,
  onVisitsChange,
  onUnitsChange,
  onSubVisitsChange,
  onSubUnitsChange,
  onDurationChange,
  onRemove,
  onRemoveSub,
  onQuote,
  onAddMore,
    onCertToggle,      // NEW
  onSubCertToggle,   // NEW
}) {
  const displayName = it.item_name || it.item_code || "AMC service";
  const sector_type = it.sector_type || "Commercial";
  const [failedImage, setFailedImage] = useState(null);
  const serviceType = it.amc_type_name || it.amc_type || it.amcTypeName || it.amcType || "";
  const subItems = it.subItems || [];
  const currentDuration = it.selectedDuration || "12 Months"; 
  const durationOptions = getDurationOptionsForItem(it);
  const { subtotal, discountPercentage, discountAmount, total, hasPayable } = lineTotal(it, currentDuration);
  const isFixed = it.custom_type === "Fixed";
  const showVisit = hasVisitControl(it);
  const showUnit = hasUnitControl(it);
  const capped = hasVisitCap(it);
  const maxVisits = capped ? getMaxVisits(it, currentDuration) : null;
  const displayVisits = getScaledVisits(it, currentDuration); 
  const [visitWarning, setVisitWarning] = useState("");
  const warnTimerRef = useRef(null);
  // Cert charge totals — label matches what's actually billed.
  const parentCertAmount = getCertificationChargeAmount(it);
  const perVisitCertCharge = Number(it.custom_certification_charge) || 0;


  // ========================= Visit Control Handlers ========================
  const showVisitWarning = useCallback((msg) => {
    setVisitWarning(msg);
    if (warnTimerRef.current) clearTimeout(warnTimerRef.current);
    warnTimerRef.current = setTimeout(() => setVisitWarning(""), 3000);
  }, []);

  useEffect(
    () => () => {
      if (warnTimerRef.current) clearTimeout(warnTimerRef.current);
    },
    []
  );

 const handleVisitsChange = useCallback(
    (next) => {
      const n = Math.max(1, Math.floor(Number(next) || 1));

      if (!capped) {
        onVisitsChange?.(it.item_code, n);
        return;
      }

      if (n > maxVisits) {
        showVisitWarning(
          `Max ${maxVisits} service${maxVisits > 1 ? "s" : ""} allowed for ` +
            `${durationValueToMonths(currentDuration)} month duration.`
        );
        onVisitsChange?.(it.item_code, maxVisits);
        return;
      }

      // ✅ FIX: Save exactly what the user selected
      onVisitsChange?.(it.item_code, n);
    },
    [
      capped,
      maxVisits,
      currentDuration,
      it.item_code,
      onVisitsChange,
      showVisitWarning,
    ]
  );


  const handleVisitClamp = useCallback(
    ({ reason, max }) => {
      if (!capped) return;
      if (reason !== "max") return;
      showVisitWarning(
        `Max ${max} service${max > 1 ? "s" : ""} allowed for ` +
          `${durationValueToMonths(currentDuration)} month duration.`
      );
    },
    [capped, currentDuration, showVisitWarning]
  );



  // ======================== Duration Control Handler ========================
  const handleDurationChange = (e) => {
    const newDuration = e.target.value;
    
    if (capped) {
      // ✅ FIX: Set visits directly to the new maximum for this duration
      const newMaxScaled = getMaxVisits(it, newDuration);
      onVisitsChange?.(it.item_code, newMaxScaled);
    } else {
      onVisitsChange?.(it.item_code, 1);
    }

    if (onDurationChange) onDurationChange(it.item_code, newDuration);
  };

 




  return (
    <li className={styles.ecItem}>
      <div className={styles.ecItemTop}>
        <div className={styles.ecThumb}>
          {image && failedImage !== image ? (
            <img src={image} alt="" loading="lazy" onError={() => setFailedImage(image)} />
          ) : (
            <span aria-hidden="true">{displayName.slice(0, 2).toUpperCase()}</span>
          )}
        </div>
        <div className={styles.ecItemDetails}>
          <span className={styles.ecItemCategory}>{[serviceType, sector_type].filter(Boolean).join(" · ")}</span>
          <h3>{prettyName(displayName)}</h3>
          <p className={styles.ecItemCode}>{it.item_code}</p>
          <div className={styles.ecPrice}>
            {hasPayable ? (
              <>
                <strong>{inr(total, it.currency)}</strong>
                {discountAmount > 0 && (
                  <><s>{inr(subtotal, it.currency)}</s><span className={styles.ecDiscount}>{discountPercentage}% off</span></>
                )}
              </>
            ) : <strong className={styles.ecRequest}>Price on request</strong>}
          </div>
          {Number(it.custom_min_amount) > 0 && Number(it.custom_unit) > 0 && (
            <p className={styles.ecMinimum}>
              Minimum {inr(Number(it.custom_min_amount), it.currency)} for {Number(it.custom_unit).toLocaleString("en-IN")} {it.uom || it.stock_uom || "Nos"}
            </p>
          )}
        </div>
      </div>

      <div className={styles.ecItemControls}>
        {hasQtyControls(it) && showVisit && (
          <div className={styles.ecControl}>
            <span className={styles.ecControlLabel}>Visits {capped && <small>Max {maxVisits}</small>}</span>
            {isFixed ? (
              <span className={styles.cartItem__qtyFixed}>{displayVisits}</span>
            ) : (
              <QtyStepper className={styles.cartItem__qty} value={displayVisits}
                max={capped ? maxVisits : undefined} onChange={handleVisitsChange}
                onClamp={capped ? handleVisitClamp : undefined} />
            )}
            {visitWarning && <span className={styles.cartItem__warning} role="alert">{visitWarning}</span>}
          </div>
        )}
        {hasQtyControls(it) && showUnit && (
          <div className={styles.ecControl}>
            <span className={styles.ecControlLabel}>Quantity ({it.uom || it.stock_uom || "Nos"})</span>
            <QtyStepper className={styles.cartItem__qty} value={it.units || 1}
              onChange={(n) => onUnitsChange(it.item_code, n)} />
          </div>
        )}
        <label className={styles.ecControl}>
          <span className={styles.ecControlLabel}>Contract duration</span>
          <select className={styles.cartItem__durationSelect} value={currentDuration}
            onChange={handleDurationChange} aria-label={`AMC duration for ${displayName}`}>
            {durationOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}{opt.months >= MIN_DISCOUNT_MONTHS && opt.discount > 0 ? ` (${opt.discount}% off)` : ""}
              </option>
            ))}
          </select>
        </label>
      </div>
      {hasCertificationCharge(it) && (
        <label className={styles.ecCertification}>
          <input type="checkbox" checked={it.certification_selected !== false}
            onChange={(e) => onCertToggle?.(it.item_code, e.target.checked)} />
          <span>Pre &amp; post water lab testing
            <small> {inr(parentCertAmount, it.currency)}
              {parentCertAmount > perVisitCertCharge && displayVisits > 1 && ` (${inr(perVisitCertCharge, it.currency)} × ${displayVisits})`}
            </small>
          </span>
        </label>
      )}

      {subItems.length > 0 && (
        <div className={styles.ecSubSection}>
          <h4>Additional items ({subItems.length})</h4>
          <ul className={styles.cartItem__subs}>
            {subItems.map((s) => (
              <SubItem key={s.item_code} styles={styles} item={s}
                parentCode={it.item_code} parentDuration={currentDuration}
                onVisitsChange={onSubVisitsChange} onUnitsChange={onSubUnitsChange}
                onRemove={onRemoveSub} onCertToggle={onSubCertToggle} />
            ))}
          </ul>
        </div>
      )}

      <div className={styles.ecItemActions}>
        <button type="button" className={styles.ecTextButton}
          onClick={() => onRemove(it.item_code)} aria-label={`Remove ${displayName}`}>Remove</button>
        <button type="button" className={styles.ecTextButton}
          onClick={() => onAddMore(it)}>+ Add sub-item</button>
        <button type="button" className={styles.ecItemQuote}
          onClick={() => onQuote(it)}>Quote this service →</button>
      </div>
    </li>
  );
}
