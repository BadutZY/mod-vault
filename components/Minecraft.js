"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const INK = { k: "#000", w: "#fff", b: "#666", c: "#cfcfcf", g: "#e6e6e6", y: "#e0700f", r: "#8c8c8c", s: "#b9b9b9" };
const ART = {
  pickaxe: ["..kkkk..", ".kccccck", "..kkbcck", "...bbkck", "..bbk.ck", ".bbk..k.", "bbk.....", "bk......"],
  sword: ["......kk", ".....kck", "....kck.", "k..kck..", "kkkck...", ".kyk....", "kbkkk...", "kk..k..."],
  chest: ["kkkkkkkk", "kbbbbbbk", "kbbbbbbk", "kkkyykkk", "kbbyybbk", "kbbbbbbk", "kbbbbbbk", "kkkkkkkk"],
  potion: ["..kbbk..", "...kk...", "..kwwk..", ".kwwwwk.", "krrrrrrk", "krwrrrrk", ".krrrrk.", "..kkkk.."],
  gem: ["........", "..kkkk..", ".kcwcck.", "kcwcccck", "kcccccck", ".kcccck.", "..kcck..", "...kk..."],
  block: ["kkkkkkkk", "kggggggk", "kgggbggk", "kbgbbbgk", "kbbbbbbk", "kbbsbbbk", "kbbbbbbk", "kkkkkkkk"],
};

export const Pixel = ({ name, size = 32 }) => (
  <svg className="px" width={size} height={size} viewBox="0 0 8 8" aria-hidden="true">
    {ART[name].flatMap((row, y) => [...row].map((p, x) => INK[p] && <rect key={`${x}-${y}`} x={x} y={y} width="1.05" height="1.05" fill={INK[p]} />))}
  </svg>
);

export const toast = (title, text) => dispatchEvent(new CustomEvent("mc:toast", { detail: { title, text } }));

export default function Effects() {
  const reduced = useReducedMotion();
  const [note, setNote] = useState(null);
  const [up, setUp] = useState(false);

  useEffect(() => {
    let timer;
    const show = (e) => { setNote(e.detail); clearTimeout(timer); timer = setTimeout(() => setNote(null), 3200); };
    const scroll = () => setUp(scrollY > 500);
    const burst = (e) => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      for (let i = 0; i < 8; i++) {
        const s = document.createElement("i");
        s.className = "spark";
        s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${["#fff", "#999", "#ccc", "#e0700f"][i % 4]};--x:${Math.cos(i * 0.785) * 55}px;--y:${Math.sin(i * 0.785) * 55}px`;
        s.onanimationend = () => s.remove();
        document.body.append(s);
      }
    };
    addEventListener("mc:toast", show);
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("pointerdown", burst);
    const hello = setTimeout(() => toast("Achievement unlocked", "You opened the Vault"), 900);
    return () => {
      clearTimeout(timer); clearTimeout(hello);
      removeEventListener("mc:toast", show); removeEventListener("scroll", scroll); removeEventListener("pointerdown", burst);
    };
  }, []);

  return (
    <>
      <div className="bg" aria-hidden="true">
        {Object.keys(ART).concat(Object.keys(ART)).map((n, i) => (
          <span key={i} style={{ left: `${(i * 37) % 96}%`, animationDuration: `${18 + (i % 5) * 4}s`, animationDelay: `-${i * 3}s` }}><Pixel name={n} size={24 + (i % 3) * 8} /></span>
        ))}
      </div>
      <AnimatePresence>
        {note && (
          <motion.div className="toast" role="status" initial={{ x: 360 }} animate={{ x: 0 }} exit={{ x: 360 }}>
            <Pixel name="gem" /><div><em>{note.title}</em>{note.text}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {up && (
          <motion.button key="respawn" className="respawn" aria-label="Back to top"
            initial={{ opacity: 0, y: 40, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 40, scale: 0.8 }}
            whileHover={{ y: -4 }} whileTap={{ scale: 0.94 }} transition={{ type: "spring", stiffness: 220, damping: 22 }}
            onClick={() => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}>
            <i><Pixel name="block" size={28} /></i><span>Respawn</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}