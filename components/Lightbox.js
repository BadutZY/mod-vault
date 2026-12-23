"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { Icon, CLOSE } from "./ui";

const PREV = "M15 4l-8 8 8 8";
const NEXT = "M9 4l8 8-8 8";

export default function Lightbox({ images, index, onChange }) {
  const [mounted, setMounted] = useState(false);
  const box = useRef(null);
  const open = index !== null;
  const shot = open ? images[index] : null;
  const go = (step) => onChange((index + step + images.length) % images.length);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const last = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    box.current?.focus();
    return () => { document.body.style.overflow = overflow; last?.focus?.({ preventScroll: true }); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [index]);

  if (!mounted) return null;
  return createPortal(
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {shot && (
          <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => onChange(null)}>
            <motion.div ref={box} className="modal-box" role="dialog" aria-modal="true" aria-label={shot.title || "Mod screenshot"} tabIndex={-1}
              initial={{ scale: 0.85, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 24 }}
              transition={{ type: "spring", stiffness: 220, damping: 24 }} onClick={(e) => e.stopPropagation()}>
              <div className="modal-head">
                <b>{shot.title || "Screenshot"}</b>
                <button onClick={() => onChange(null)} aria-label="Close"><Icon d={CLOSE} /></button>
              </div>
              <div className="modal-view">
                <motion.img key={shot.url} src={shot.url} alt={shot.title || "Mod screenshot"}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} />
              </div>
              {images.length > 1 && (
                <div className="modal-foot">
                  <button onClick={() => go(-1)} aria-label="Previous photo"><Icon d={PREV} /></button>
                  <span>{index + 1} / {images.length}</span>
                  <button onClick={() => go(1)} aria-label="Next photo"><Icon d={NEXT} /></button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>,
    document.body
  );
}