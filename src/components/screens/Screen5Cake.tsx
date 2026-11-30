"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { BirthdayCake } from "@/components/BirthdayCake";
import { cakeConfetti } from "@/lib/confetti";
import { playCandleBlowSfx } from "@/lib/sound";

interface Screen5CakeProps {
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen5Cake({ onContinue, sfxEnabled }: Screen5CakeProps) {
  const { cakeScreen } = birthdayConfig;
  const total = cakeScreen.candleCount;

  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: total }, () => true)
  );
  const [wishGranted, setWishGranted] = useState(false);

  const blowAll = () => {
    if (!litCandles.some(Boolean)) return;
    litCandles.forEach((_, idx) => {
      setTimeout(() => {
        setLitCandles((prev) => {
          const next = [...prev];
          next[idx] = false;
          return next;
        });

        if (idx === total - 1) {
          setTimeout(() => {
            setWishGranted(true);
            cakeConfetti();
            playCandleBlowSfx(sfxEnabled);
          }, 240);
        }
      }, idx * 100);
    });
  };

  const blowSingle = (index: number) => {
    if (!litCandles[index]) return;
    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = false;
      if (next.every((c) => !c)) {
        setTimeout(() => {
          setWishGranted(true);
          cakeConfetti();
          playCandleBlowSfx(sfxEnabled);
        }, 220);
      }
      return next;
    });
  };

  const relight = () => {
    setWishGranted(false);
    setLitCandles(Array.from({ length: total }, () => true));
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/85 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs">
        <Sparkles className="h-3.5 w-3.5 text-[#F7B801]" />
        {cakeScreen.badge}
      </span>

      <h2 className="mt-3 font-[var(--font-display)] text-4xl font-bold text-[#2D232E] sm:text-5xl">
        {cakeScreen.heading}
      </h2>

      <p className="mt-2 max-w-md text-sm font-medium text-[#5C4E5E] sm:text-base">
        {cakeScreen.wishPrompt}
      </p>

      <div className="mt-8 w-full rounded-[2.25rem] border-3 border-white bg-white/75 p-6 shadow-[0_24px_60px_-20px_rgba(184,146,255,0.4)] backdrop-blur-xl sm:p-10">
        <BirthdayCake
          litCandles={litCandles}
          onBlowSingle={blowSingle}
          onBlowAll={blowAll}
          onRelight={relight}
          blowLabel={cakeScreen.blowButtonLabel}
          relightLabel={cakeScreen.relightButtonLabel}
        />

        <AnimatePresence>
          {wishGranted && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="mx-auto mt-7 max-w-md rounded-2xl border-2 border-[#FFE4EE] bg-gradient-to-r from-[#FFF0F6] via-[#F7F2FF] to-[#FFF6EB] p-5 shadow-sm"
            >
              <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#D6336C]">
                {cakeScreen.wishGrantedTitle}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#5C4E5E]">
                {cakeScreen.wishGrantedSubtitle}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(255,107,157,0.55)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{cakeScreen.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
