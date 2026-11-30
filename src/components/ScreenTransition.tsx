"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export type TransitionStyle = "zoom" | "slide" | "curtain" | "pop";

interface ScreenTransitionProps {
  screenKey: string | number;
  variant?: TransitionStyle;
  children: ReactNode;
}

const VARIANTS = {
  zoom: {
    initial: { opacity: 0, scale: 0.92 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.05 },
  },
  slide: {
    initial: { opacity: 0, x: 48 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -48 },
  },
  curtain: {
    initial: { opacity: 0, y: 36, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -28, scale: 0.97 },
  },
  pop: {
    initial: { opacity: 0, scale: 0.88, rotate: -1 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
    exit: { opacity: 0, scale: 0.94, rotate: 1 },
  },
};

export function ScreenTransition({
  screenKey,
  variant = "zoom",
  children,
}: ScreenTransitionProps) {
  const chosen = VARIANTS[variant];

  return (
    <motion.div
      key={screenKey}
      initial={chosen.initial}
      animate={chosen.animate}
      exit={chosen.exit}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-4 pt-20 pb-28 sm:px-8 sm:pt-24 sm:pb-32"
    >
      {children}
    </motion.div>
  );
}
