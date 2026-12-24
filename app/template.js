"use client";
import { MotionConfig } from "motion/react";

export default function Template({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="enter">{children}</div>
    </MotionConfig>
  );
}