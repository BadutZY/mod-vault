"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Nav } from "./ui";

export default function Header() {
  const ref = useRef(null);
  const path = usePathname();

  useEffect(() => {
    let lastY = window.scrollY, raf = 0;
    const apply = () => {
      raf = 0;
      const y = window.scrollY, h = ref.current;
      if (!h) return;
      h.classList.toggle("scrolled", y > 24);
      const dy = y - lastY;
      if (Math.abs(dy) > 6) {
        h.classList.toggle("hide", dy > 0 && y > 480);
        lastY = y;
      }
      if (y < 120) h.classList.remove("hide");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    ref.current?.classList.remove("hide");
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [path]);

  return <header ref={ref} className="topbar"><Nav /></header>;
}