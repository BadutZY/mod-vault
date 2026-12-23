"use client";
import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "motion/react";
export default function Template({ children }) {
  const path = usePathname();
  // Mod pages always open at the top. Home keeps its position when going back.
  useLayoutEffect(() => {
    if (path.startsWith("/mod/")) window.scrollTo({ top: 0, behavior: "instant" });
  }, [path]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
    </MotionConfig>
  );
}