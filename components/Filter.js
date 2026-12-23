"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Icon, CLOSE } from "./ui";

const CHECK = "M4 12l5 5L20 6";

export default function Filter({ label, options, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => (e.type === "keydown" ? e.key === "Escape" : !ref.current.contains(e.target)) && setOpen(false);
    addEventListener("pointerdown", close);
    addEventListener("keydown", close);
    return () => { removeEventListener("pointerdown", close); removeEventListener("keydown", close); };
  }, [open]);

  const toggle = (v) => onChange(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
  const names = options.filter((o) => selected.includes(o.value)).map((o) => o.text);
  const title = names.length === 0 ? label : `${label}: ${names.length > 1 ? `${names.length} selected` : names[0]}`;

  return (
    <div className="filter" ref={ref}>
      <div className={`trigger ${selected.length ? "on" : ""}`}>
        <button className="name" onClick={() => setOpen(!open)} aria-expanded={open}>{title}</button>
        {selected.length > 0 && <button onClick={() => onChange([])} aria-label={`Clear ${label} filter`}><Icon d={CLOSE} size={14} /></button>}
        <button onClick={() => setOpen(!open)} aria-label={`Open ${label} filter`}>
          <motion.span animate={{ rotate: open ? 180 : 0 }}><Icon d="M5 9l7 7 7-7" size={16} /></motion.span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="menu" initial={{ opacity: 0, y: -12, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.95 }} transition={{ type: "spring", stiffness: 420, damping: 30 }}>
            <div className="menu-head">
              <span>{selected.length} selected</span>
              <button onClick={() => onChange([])} disabled={!selected.length}>Clear</button>
            </div>
            <div className="menu-list">
              {options.map((o) => (
                <button key={o.value} aria-pressed={selected.includes(o.value)} onClick={() => toggle(o.value)}>
                  {o.text}{selected.includes(o.value) && <Icon d={CHECK} />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
