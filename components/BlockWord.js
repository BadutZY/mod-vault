"use client";
import { useEffect, useRef } from "react";

// 5x5 block letters for the giant footer wordmark
const FONT = {
  M: ["X...X", "XX.XX", "X.X.X", "X...X", "X...X"],
  O: [".XXX.", "X...X", "X...X", "X...X", ".XXX."],
  D: ["XXXX.", "X...X", "X...X", "X...X", "XXXX."],
  V: ["X...X", "X...X", "X...X", ".X.X.", "..X.."],
  A: [".XXX.", "X...X", "XXXXX", "X...X", "X...X"],
  U: ["X...X", "X...X", "X...X", "X...X", ".XXX."],
  L: ["X....", "X....", "X....", "X....", "XXXXX"],
  T: ["XXXXX", "..X..", "..X..", "..X..", "..X.."],
};

export default function BlockWord() {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let blocks = [], debris = [], size = 0, W = 0, H = 0, raf = 0, last = 0;
    let fg, mut, bg, acc;
    const mouse = { x: -999, y: -999 };

    const colors = () => {
      const s = getComputedStyle(document.documentElement);
      [fg, mut, bg, acc] = ["--fg", "--mut", "--bg", "--acc"].map((v) => s.getPropertyValue(v).trim());
    };
    const build = () => {
      W = c.clientWidth;
      const lines = W < 640 ? ["MOD", "VAULT"] : ["MOD VAULT"];
      const cols = (word) => [...word].reduce((n, ch) => n + (ch === " " ? 3 : 6), -1);
      size = W / Math.max(...lines.map(cols));
      H = Math.ceil(size * (lines.length * 6 - 1) + 10);
      const dpr = Math.min(devicePixelRatio || 1, 2);
      c.width = W * dpr; c.height = H * dpr; c.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      blocks = []; debris = [];
      lines.forEach((word, row) => {
        let x = (W - cols(word) * size) / 2;
        for (const ch of word) {
          FONT[ch]?.forEach((line, j) => [...line].forEach((p, i) => p === "X" && blocks.push({ x: x + i * size, y: 6 + (row * 6 + j) * size, lift: 0, back: 0 })));
          x += (ch === " " ? 3 : 6) * size;
        }
      });
      draw(performance.now());
    };

    const draw = (now) => {
      const dt = Math.min(0.04, (now - last) / 1000 || 0.016);
      last = now;
      let busy = false;
      ctx.clearRect(0, 0, W, H);
      const s = size - 2, edge = Math.max(2, size * 0.14);
      for (const b of blocks) {
        if (b.back > now) {
          busy = true;
          ctx.strokeStyle = mut; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
          ctx.strokeRect(b.x + 1.5, b.y + 1.5, s - 2, s - 2); ctx.setLineDash([]);
          continue;
        }
        const d = Math.hypot(b.x + size / 2 - mouse.x, b.y + size / 2 - mouse.y);
        const want = d < size * 2.6 ? 1 - d / (size * 2.6) : 0;
        b.lift += (want - b.lift) * (still ? 1 : 0.2);
        if (Math.abs(want - b.lift) > 0.01) busy = true;
        const y = b.y - b.lift * 6;
        ctx.fillStyle = mut; ctx.fillRect(b.x, y + edge, s, s);
        ctx.fillStyle = b.lift > 0.55 ? acc : fg; ctx.fillRect(b.x, y, s, s - edge / 2);
        ctx.fillStyle = bg; ctx.globalAlpha = 0.18;
        ctx.fillRect(b.x + s * 0.18, y + s * 0.2, s * 0.22, s * 0.22);
        ctx.fillRect(b.x + s * 0.55, y + s * 0.5, s * 0.22, s * 0.22);
        ctx.globalAlpha = 1;
      }
      debris = debris.filter((p) => p.life > 0);
      for (const p of debris) {
        p.life -= dt; p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = fg; ctx.fillRect(p.x, p.y, size * 0.25, size * 0.25);
      }
      ctx.globalAlpha = 1;
      raf = busy || debris.length ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(draw); } };

    const at = (e) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const smash = () => {
      const now = performance.now();
      for (const b of blocks) {
        if (b.back > now || mouse.x < b.x || mouse.x > b.x + size || mouse.y < b.y - 6 || mouse.y > b.y + size) continue;
        b.back = now + 3200;
        if (!still) for (let i = 0; i < 6; i++) debris.push({ x: b.x + size / 2, y: b.y + size / 2, vx: (Math.random() - 0.5) * 260, vy: -Math.random() * 260, life: 1 });
      }
      wake();
    };
    const move = (e) => { at(e); if (e.buttons) smash(); else wake(); };
    const down = (e) => { at(e); smash(); };
    const leave = () => { mouse.x = mouse.y = -999; wake(); };
    const up = (e) => e.pointerType !== "mouse" && leave();

    colors(); build();
    const theme = new MutationObserver(() => { colors(); wake(); });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    let width = c.clientWidth;
    const resize = new ResizeObserver(() => { if (c.clientWidth !== width) { width = c.clientWidth; build(); } });
    resize.observe(c);
    const events = { pointermove: move, pointerdown: down, pointerleave: leave, pointercancel: leave, pointerup: up };
    Object.entries(events).forEach(([k, f]) => c.addEventListener(k, f, { passive: true }));
    return () => {
      cancelAnimationFrame(raf); theme.disconnect(); resize.disconnect();
      Object.entries(events).forEach(([k, f]) => c.removeEventListener(k, f));
    };
  }, []);

  return (
    <div className="foot-blocks">
      <canvas ref={ref} role="img" aria-label="Mod Vault, written in breakable blocks" />
      <p>Tap or drag to break the blocks. They respawn.</p>
    </div>
  );
}
