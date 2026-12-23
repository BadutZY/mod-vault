"use client";

export default function ThemeToggle() {
  function toggle(e) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch {}
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();

    const b = e.currentTarget.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 2;
    // Comic burst: a spiky star that grows and spins out of the button
    const star = (r, turn) => `polygon(${Array.from({ length: 28 }, (_, i) => {
      const a = (i * Math.PI) / 14 + turn, d = i % 2 ? r * 0.55 : r;
      return `${x + d * Math.cos(a)}px ${y + d * Math.sin(a)}px`;
    }).join(",")})`;

    document.startViewTransition(apply).ready.then(() =>
      root.animate(
        { clipPath: [star(0, 0), star(R * 0.18, 0.25), star(R, 0.7)], offset: [0, 0.35, 1] },
        { duration: 900, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
      )
    ).catch(() => {});
  }

  return (
    <button className="theme" onClick={toggle} aria-label="Toggle theme">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <g className="sun"><circle cx="12" cy="12" r="5" /><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2" /></g>
        <path className="moon" d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z" />
      </svg>
    </button>
  );
}
