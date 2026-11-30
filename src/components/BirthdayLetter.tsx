"use client";

import { motion } from "framer-motion";
import { RotateCcw, Heart } from "lucide-react";

interface BirthdayLetterProps {
  lines: string[];
  closeLabel: string;
  onClose: () => void;
}

export function BirthdayLetter({
  lines,
  closeLabel,
  onClose,
}: BirthdayLetterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scaleY: 0.7 }}
      animate={{ opacity: 1, y: 0, scaleY: 1 }}
      exit={{ opacity: 0, y: 24, scaleY: 0.75 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "top center" }}
      className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-[#FFFDF7] to-[#FFF5F8] p-7 text-left shadow-[0_28px_65px_-20px_rgba(255,107,157,0.4)] sm:p-11"
    >
      {/* Decorative Flower & Heart Corner SVG */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-5 h-12 w-12 text-[#FFB3CC]"
        viewBox="0 0 60 60"
        fill="currentColor"
      >
        <circle cx="30" cy="14" r="9" opacity="0.7" />
        <circle cx="44" cy="28" r="9" opacity="0.7" />
        <circle cx="30" cy="42" r="9" opacity="0.7" />
        <circle cx="16" cy="28" r="9" opacity="0.7" />
        <circle cx="30" cy="28" r="7" fill="#FFE066" />
      </svg>

      <div className="space-y-4">
        {lines.map((line, idx) => (
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 + idx * 0.14 }}
            className={`whitespace-pre-line ${
              idx === 0 || idx === lines.length - 1
                ? "font-handwritten text-3xl font-bold text-[#D6336C]"
                : "font-handwritten text-2xl leading-relaxed text-[#2D232E]"
            }`}
          >
            {line}
          </motion.p>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-[#FFD6E8] pt-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D6336C]">
          <Heart className="h-4 w-4 fill-[#FF6B9D] text-[#FF6B9D]" />
          Sealed with love
        </span>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFE4EE] px-5 py-2 text-xs font-bold text-[#D6336C] transition hover:bg-[#FFD1E3]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {closeLabel}
        </button>
      </div>
    </motion.div>
  );
}
