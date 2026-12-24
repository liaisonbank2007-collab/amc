"use client";

import React, { useEffect, useRef, useState, useLayoutEffect, useId } from "react";
import { ArrowUpRight, Plus, Trash2, Check, ChevronDown, CalendarDays } from "lucide-react";
import { inr, prettyName } from "../lib/format";
import { hasVisitControl, hasUnitControl, hasQtyControls } from "../lib/visibility";
import {
  lineTotal, durationValueToMonths, getMaxVisits, getScaledVisits, hasVisitCap,
  MIN_DISCOUNT_MONTHS, getDurationOptionsForItem, hasCertificationCharge,
  getCertificationChargeAmount,
} from "../lib/calculations";
import { createPortal } from "react-dom";
import QtyStepper from "./QtyStepper";
import SubItem from "./SubItem";

export default function CartItem({
  styles: s, item: it, image, onVisitsChange, onUnitsChange, onSubVisitsChange,
  onSubUnitsChange, onDurationChange, onRemove, onRemoveSub, onQuote,
  onAddMore, onCertToggle, onSubCertToggle,
}) {
  const code = it.item_code;
  const name = it.item_name || code || "AMC service";
  const category = it.amc_type_name || it.amc_type || it.amcTypeName || it.amcType;
  const sector = it.sector_type || it.sectorType || "Commercial";
  const subs = it.subItems || [];
  const duration = it.selectedDuration || "12 Months";
  const options = getDurationOptionsForItem(it);
  const { subtotal, discountPercentage, discountAmount, total, hasPayable } = lineTotal(it, duration);
  const money = value => inr(value, it.currency);
  const uom = it.uom || it.stock_uom || "Nos";
  const capped = hasVisitCap(it);
  const max = capped ? getMaxVisits(it, duration) : undefined;
  const visits = getScaledVisits(it, duration);
  const charge = getCertificationChargeAmount(it);
  const perVisit = Number(it.custom_certification_charge) || 0;
  const [failed, setFailed] = useState(null);
  const [warning, setWarning] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  function warn(limit) {
    clearTimeout(timer.current);
    setWarning(`Up to ${limit} visits in ${durationValueToMonths(duration)} months.`);
    timer.current = setTimeout(() => setWarning(""), 3000);
  }

  function changeVisits(next) {
    const n = Math.max(1, Math.floor(Number(next) || 1));
    if (capped && n > max) warn(max);
    onVisitsChange?.(code, capped && n > max ? max : n);
  }

  function changeDuration(next) {
    setWarning("");
    onVisitsChange?.(code, capped ? getMaxVisits(it, next) : 1);
    onDurationChange?.(code, next);
  }

  return (
    <li className={s.ecItem}>
      <div className={s.ecItemTop}>
        <div className={s.ecThumb}>
          {image && failed !== image ?
            <img src={image} alt="" loading="lazy" onError={() => setFailed(image)}/> :
            <span aria-hidden="true">{name.slice(0, 2).toUpperCase()}</span>}
        </div>
        <div className={s.ecItemDetails}>
          <div className={s.ecEyebrow}>{[category, sector].filter(Boolean).join(" · ")}</div>
          <h3>{prettyName(name)}</h3>
          {code && String(code).trim().toLowerCase() !== String(prettyName(name)).trim().toLowerCase() && <small>{code}</small>}
          {Number(it.custom_min_amount) > 0 && Number(it.custom_unit) > 0 &&
            <small>Minimum {money(Number(it.custom_min_amount))} for {Number(it.custom_unit).toLocaleString("en-IN")} {uom}</small>}
        </div>
        <div className={s.ecPrice}>
          <strong>{hasPayable ? money(total) : "Price on request"}</strong>
          {hasPayable && discountAmount > 0 &&
            <div><s>{money(subtotal)}</s> <span className={s.ecDiscount}>{discountPercentage}% off</span></div>}
        </div>
      </div>
      <div className={s.ecItemControls}>
        {hasQtyControls(it) && hasVisitControl(it) &&
          <div className={s.ecControl} role="group" aria-label={`Visits for ${name}`}>
            <span>Visits {capped && <small>Max {max}</small>}</span>
            {it.custom_type === "Fixed" ? <span className={s.ecFixed}>{visits}</span> :
              <QtyStepper className={s.ecStepper} value={visits} max={max} onChange={changeVisits}
                onClamp={capped ? ({ reason, max: limit }) => reason === "max" && warn(limit) : undefined}/>}
            {warning && <small role="alert">{warning}</small>}
          </div>}
        {hasQtyControls(it) && hasUnitControl(it) &&
          <div className={s.ecControl} role="group" aria-label={`Quantity for ${name}`}>
            <span>Quantity ({uom})</span>
            <QtyStepper className={s.ecStepper} value={it.units || 1} onChange={n => onUnitsChange(code, n)}/>
          </div>}
        <DurationPicker styles={s} name={name} options={options} value={duration} onChange={changeDuration}/>
      </div>
      {hasCertificationCharge(it) &&
        <label className={s.ecCertification}>
          <input type="checkbox" checked={it.certification_selected !== false} onChange={e => onCertToggle?.(code, e.target.checked)}/>
          <span className={s.ecCheck} aria-hidden="true"><Check size={15} strokeWidth={3}/></span>
          <span>Water lab testing<small>Before and after cleaning</small></span>
          <span className={s.ecFee}>{money(charge)}
            {charge > perVisit && visits > 1 && <small>{money(perVisit)} × {visits} visits</small>}
          </span>
        </label>}
      {subs.length > 0 &&
        <div className={s.ecSubSection}>
          <h4>Additional items ({subs.length})</h4>
          <ul className={s.cartItem__subs}>
            {subs.map(sub => <SubItem key={sub.item_code} styles={s} item={sub} parentCode={code} parentDuration={duration}
              onVisitsChange={onSubVisitsChange} onUnitsChange={onSubUnitsChange} onRemove={onRemoveSub} onCertToggle={onSubCertToggle}/>)}
          </ul>
        </div>}
      <div className={s.ecItemActions}>
        <button type="button" className={s.ecClear} onClick={() => onRemove(code)} aria-label={`Remove ${name}`}><Trash2 size={15}/> Remove</button>
        {/* <button type="button" className={s.ecTextButton} onClick={() => onAddMore(it)}><Plus size={16}/> Add sub-item</button> */}
        <button type="button" className={s.ecItemQuote} onClick={() => onQuote(it)}>Quote this service <ArrowUpRight size={16}/></button>
      </div>
    </li>
  );
}

function saving(opt) {
  return opt && opt.months >= MIN_DISCOUNT_MONTHS && opt.discount > 0
    ? `${opt.discount}% off` : "";
}

function DurationPicker({ styles: s, name, options, value, onChange }) {
  const id = useId();
  const trigger = useRef(null);
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const selected = options.findIndex(o => String(o.value) === String(value));
  const current = options[selected];
  const last = options.length - 1;
  const index = Math.max(0, Math.min(active, last));
  const search = useRef({ text: "", time: 0 });

  function show(start = Math.max(0, selected)) {
    if (last < 0) return;
    setActive(start);
    setOpen(true);
  }

  function choose(i) {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
    if (options[i] && i !== selected) onChange(String(options[i].value));
  }

  useLayoutEffect(() => {
    if (!open) return;
    const field = trigger.current;
    const list = menu.current;
    if (!field || !list) { setOpen(false); return; }
    const viewport = window.visualViewport;
    function position() {
      const r = field.getBoundingClientRect();
      const top = viewport?.offsetTop ?? 0;
      const left = viewport?.offsetLeft ?? 0;
      const width = viewport?.width ?? window.innerWidth;
      const bottom = top + (viewport?.height ?? window.innerHeight);
      const bar = document.getElementsByClassName(s.ecMobileCheckout)[0];
      const limit = bar?.offsetHeight ? Math.min(bottom, bar.getBoundingClientRect().top) : bottom;
      const above = r.top - top - 18;
      const below = limit - r.bottom - 18;
      if (r.bottom <= top || r.top >= limit) { setOpen(false); return; }
      const w = Math.min(Math.max(r.width, 244), width - 24);
      list.style.width = w + "px";
      list.style.left = Math.max(left + 12, Math.min(r.left, left + width - w - 12)) + "px";
      const desired = Math.min(258, list.scrollHeight + 2);
      const up = below < desired && above > below;
      const space = Math.max(0, up ? above : below);
      list.style.maxHeight = Math.min(258, space) + "px";
      list.style.top = (up ? r.top - 7 - list.offsetHeight : r.bottom + 7) + "px";
    }
    function dismiss(event) {
      if (!field.contains(event.target) && !list.contains(event.target)) setOpen(false);
    }
    function scroll(event) {
      if (event.target !== list) position();
    }
    position();
    document.addEventListener("pointerdown", dismiss, true);
    document.addEventListener("focusin", dismiss);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", scroll, true);
    viewport?.addEventListener("resize", position);
    viewport?.addEventListener("scroll", position);
    return () => {
      document.removeEventListener("pointerdown", dismiss, true);
      document.removeEventListener("focusin", dismiss);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", scroll, true);
      viewport?.removeEventListener("resize", position);
      viewport?.removeEventListener("scroll", position);
    };
  }, [open, last, s.ecMobileCheckout]);

  useLayoutEffect(() => {
    if (!open) return;
    const list = menu.current;
    const row = document.getElementById(`${id}-${index}`);
    if (!row || !list) return;
    const y = row.offsetTop;
    if (y < list.scrollTop + 6) list.scrollTop = y - 6;
    else if (y + row.offsetHeight > list.scrollTop + list.clientHeight - 6)
      list.scrollTop = y + row.offsetHeight - list.clientHeight + 6;
  }, [open, index]);

  function keyboard(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    switch (e.key) {
      case "ArrowDown": case "ArrowUp":
        if (!open) show();
        else setActive(Math.max(0, Math.min(last, index + (e.key === "ArrowDown" ? 1 : -1))));
        break;
      case "Home": show(0); break;
      case "End": show(last); break;
      case "Enter": case " ":
        if (open) choose(index);
        else show();
        break;
      case "Escape":
        if (!open) return;
        e.stopPropagation();
        setOpen(false);
        break;
      case "Tab": setOpen(false); return;
      default: {
        if (!/^[0-9]$/.test(e.key)) return;
        const now = Date.now();
        const text = (now - search.current.time < 750 ? search.current.text : "") + e.key;
        search.current = { text, time: now };
        const hit = options.findIndex(o => String(o.label).startsWith(text));
        if (hit >= 0) show(hit);
      }
    }
    e.preventDefault();
  }

  return (
    <div className={s.ecControl}>
      <span id={id + "-label"}>Contract duration</span>
      <button type="button" role="combobox" ref={trigger} className={s.ecDuration}
        aria-label={`Contract duration for ${name}`} aria-haspopup="listbox"
        aria-expanded={open} aria-controls={open ? id : undefined}
        aria-activedescendant={open ? `${id}-${index}` : undefined}
        disabled={last < 0} onClick={() => open ? setOpen(false) : show()} onKeyDown={keyboard}>
        <CalendarDays size={17} aria-hidden="true"/>
        <span>{current?.label ?? (last < 0 ? "Unavailable" : "Select duration")}</span>
        {saving(current) && <small className={s.ecSaving}>{saving(current)}</small>}
        <ChevronDown size={17} aria-hidden="true"/>
      </button>
      {open && createPortal(
        <div ref={menu} id={id} role="listbox" aria-label={`Contract duration for ${name}`}
          className={s.ecDurationMenu} onMouseDown={e => e.preventDefault()}>
          {options.map((opt, i) => {
            const yearly = Number(opt.months) >= 12;
            const group = !i || yearly !== (Number(options[i - 1].months) >= 12);
            return (
              <React.Fragment key={opt.value}>
                {group && <div className={s.ecDurationGroup} aria-hidden="true">{yearly ? "Years" : "Months"}</div>}
                <div id={`${id}-${i}`} role="option" aria-selected={selected === i}
                  data-active={index === i} className={s.ecDurationOption}
                  onClick={() => choose(i)}>
                  <span>{opt.label}</span>
                  {saving(opt) && <small className={s.ecSaving}>{saving(opt)}</small>}
                  {selected === i && <Check size={17} strokeWidth={2.5} aria-hidden="true"/>}
                </div>
              </React.Fragment>
            );
          })}
        </div>, document.body
      )}
    </div>
  );
}
