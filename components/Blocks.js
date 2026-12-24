"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, animate, useAnimationFrame, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { Pixel, toast } from "./Minecraft";
import { num } from "./ui";

const DROPS = ["gem", "pickaxe", "sword", "potion", "chest"];
const HITS = 5;
const soft = { stiffness: 120, damping: 18 };

export function MineBlock() {
  const reduced = useReducedMotion();
  const rx = useMotionValue(-24), ry = useMotionValue(35);
  const x = useSpring(rx, soft), y = useSpring(ry, soft);
  const drag = useRef(null);
  const [hits, setHits] = useState(0);
  const [bag, setBag] = useState([]);

  useAnimationFrame((_, delta) => {
    if (!reduced && !drag.current) ry.set(ry.get() + delta * 0.018);
  });

  const mine = () => {
    if (hits + 1 < HITS) return setHits(hits + 1);
    const item = DROPS[Math.floor(Math.random() * DROPS.length)];
    setHits(0);
    setBag((b) => [...b, { item, id: b.length }]);
    toast("Block mined", `You got a ${item}`);
  };
  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, moved: 0 };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    ry.set(ry.get() + dx * 0.6);
    rx.set(Math.max(-70, Math.min(70, rx.get() - dy * 0.6)));
    drag.current = { x: e.clientX, y: e.clientY, moved: d.moved + Math.abs(dx) + Math.abs(dy) };
  };
  const release = () => {
    if (drag.current && drag.current.moved < 8) mine();
    drag.current = null;
  };

  return (
    <div className="mine">
      <div className="stage" role="button" tabIndex={0} aria-label="Mine the grass block. Drag to rotate."
        onPointerDown={down} onPointerMove={move} onPointerUp={release} onPointerCancel={() => (drag.current = null)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), mine())}>
        <motion.div key={hits} initial={{ scale: hits ? 0.86 : 1 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 12 }} style={{ transformStyle: "preserve-3d" }}>
          <motion.div className="cube" style={{ rotateX: x, rotateY: y }}>{[1, 2, 3, 4, 5, 6].map((i) => <i key={i} />)}</motion.div>
        </motion.div>
      </div>
      <div className="hp" aria-hidden="true"><motion.i animate={{ scaleX: 1 - hits / HITS }} /></div>
      <p className="pixel">Tap to mine, drag to spin</p>
      <div className="bag" role="group" aria-label={`${bag.length} items collected`}>
        <AnimatePresence mode="popLayout">
          {bag.slice(-5).map(({ item, id }) => (
            <motion.span key={id} layout initial={{ y: -80, scale: 0, rotate: -180 }} animate={{ y: 0, scale: 1, rotate: 0 }} exit={{ scale: 0 }} whileHover={{ y: -8, rotate: 12 }}>
              <Pixel name={item} />
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Tilt({ children }) {
  const reduced = useReducedMotion();
  const rx = useSpring(0, soft), ry = useSpring(0, soft);
  const move = (e) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 4);
  };
  return (
    <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.div>
  );
}

export function CountUp({ value }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(value);
  useEffect(() => {
    if (reduced) return setN(value);
    const run = animate(0, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => run.stop();
  }, [value, reduced]);
  return num(n);
}