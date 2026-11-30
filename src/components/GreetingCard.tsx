"use client";

import { motion } from "framer-motion";
import { MailOpen, Sparkles } from "lucide-react";
import type { GreetingCardItem } from "@/config/birthday";

interface GreetingCardProps {
  card: GreetingCardItem;
  isFlipped: boolean;
  onToggle: () => void;
  index: number;
}

export function GreetingCard({
  card,
  isFlipped,
  onToggle,
  index,
}: GreetingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.09 }}
      className="perspective-1200 h-[280px] w-full sm:h-[300px]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isFlipped}
        aria-label={`${card.title}: ${isFlipped ? "Message opened" : card.previewHint}`}
        className={`preserve-3d relative h-full w-full cursor-pointer text-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B9D] ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front: Closed Colorful Envelope / Card */}
        <div
          className={`backface-hidden absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[1.75rem] border-3 border-white bg-gradient-to-br ${card.bgGradient} p-6 shadow-[0_18px_38px_-14px_rgba(45,35,46,0.2)]`}
        >
          {/* Decorative Envelope Flap Line */}
          <div
            className="pointer-events-none absolute top-0 left-0 right-0 h-20 border-b-2 border-dashed border-white/70 bg-white/25"
            style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0)" }}
            aria-hidden="true"
          />

          <span className="relative z-10 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold tracking-wider text-[#5C4E5E] uppercase">
            {card.from}
          </span>

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="mb-2 text-4xl drop-shadow-xs">{card.sticker}</span>
            <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#2D232E]">
              {card.title}
            </h3>
          </div>

          <span
            className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold shadow-xs"
            style={{ color: card.accentColor }}
          >
            <MailOpen className="h-3.5 w-3.5" />
            {card.previewHint}
          </span>
        </div>

        {/* Back: Opened Message Inside */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border-3 border-white bg-white p-6 shadow-[0_22px_45px_-14px_rgba(184,146,255,0.35)]">
          <div className="flex items-center justify-between">
            <span
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider"
              style={{ color: card.accentColor }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {card.title}
            </span>
            <span className="text-xl">{card.sticker}</span>
          </div>

          <p className="font-handwritten my-auto text-2xl leading-snug text-[#2D232E]">
            “{card.message}”
          </p>

          <span className="text-[11px] font-semibold text-[#8A798D] uppercase tracking-wider">
            Tap to close card
          </span>
        </div>
      </button>
    </motion.div>
  );
}
