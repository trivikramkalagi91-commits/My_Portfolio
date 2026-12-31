"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed top-0 left-0 right-0 z-[65] h-[2.5px] origin-left bg-gradient-to-r from-[#8c1515] via-[#cf1818] to-[#ff4e42] shadow-[0_0_12px_rgba(234,43,36,0.75)]"
    />
  );
}
