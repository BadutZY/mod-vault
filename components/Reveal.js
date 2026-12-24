"use client";
import { useEffect, useRef } from "react";

function useInView(rootMargin) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.add("in");
      io.disconnect();
    }, { rootMargin, threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return ref;
}

export default function Reveal({ children, className = "", variant = "up", delay = 0 }) {
  const ref = useInView("0px 0px -8% 0px");
  return <div ref={ref} className={`rv rv-${variant} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</div>;
}

export function SplitText({ text, start = 0 }) {
  const ref = useInView("0px 0px -5% 0px");
  return (
    <span ref={ref} className="st">
      <span className="sr">{text}</span>
      {text.split(" ").map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="st-mask"><span className="st-c" style={{ "--i": start + i }}>{word}</span></span>{" "}
        </span>
      ))}
    </span>
  );
}