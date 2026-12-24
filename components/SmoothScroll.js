"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

let homeY = 0;
let wantVault = false;
let lenisNow = null;

const vaultY = () => {
  let y = 0;
  for (let el = document.getElementById("vault"); el; el = el.offsetParent) y += el.offsetTop;
  return Math.max(0, y - 75);
};
export const requestVault = (restore) => { wantVault = !(restore && homeY > 0); };
export const scrollToVault = () => {
  if (lenisNow) lenisNow.scrollTo(vaultY(), { force: true });
  else window.scrollTo({ top: vaultY(), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
};

export default function SmoothScroll() {
  const bar = useRef(null);
  const path = usePathname();
  const page = useRef(path);
  const first = useRef(true);

  useEffect(() => {
    history.scrollRestoration = "manual";
    const clean = setTimeout(() => {
      if (location.hash !== "#vault") return;
      history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo({ top: vaultY(), behavior: "instant" });
    }, 100);
    const save = () => {
      if (page.current === "/" && location.pathname === "/") homeY = scrollY;
    };
    addEventListener("scroll", save, { passive: true });
    return () => { clearTimeout(clean); removeEventListener("scroll", save); };
  }, []);

  useLayoutEffect(() => {
    page.current = path;
    if (first.current) { first.current = false; return; }
    const toVault = path === "/" && wantVault;
    wantVault = false;
    let target = 0;
    let frame, tries = 0;
    const jump = () => {
      target = toVault ? vaultY() : path === "/" ? homeY : 0;
      lenisNow?.resize();
      lenisNow?.scrollTo(target, { immediate: true, force: true });
      window.scrollTo({ top: target, behavior: "instant" });
    };
    const settle = () => {
      jump();
      if (++tries < 30 && (tries < 3 || Math.abs(scrollY - target) > 2)) frame = requestAnimationFrame(settle);
    };
    jump();
    frame = requestAnimationFrame(settle);
    return () => cancelAnimationFrame(frame);
  }, [path]);

  useEffect(() => {
    let frame = 0;
    const progress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    };
    addEventListener("scroll", progress, { passive: true });
    progress();

    let lenis, dead = false;
    const start = async () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const { default: Lenis } = await import("lenis");
      if (dead) return;
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, allowNestedScroll: true, prevent: (node) => node.classList?.contains("modal") });
      const raf = (t) => { lenis.raf(t); frame = requestAnimationFrame(raf); };
      frame = requestAnimationFrame(raf);
      lenisNow = lenis;
    };
    const idle = setTimeout(start, 1200);

    return () => {
      dead = true;
      clearTimeout(idle);
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenisNow = null;
      removeEventListener("scroll", progress);
    };
  }, []);

  return <div ref={bar} className="progress" aria-hidden="true" />;
}