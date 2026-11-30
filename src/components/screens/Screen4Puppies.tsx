"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { AnimatedPuppy } from "@/components/AnimatedPuppy";
import { playCardFlipSfx } from "@/lib/sound";

interface Screen4PuppiesProps {
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen4Puppies({
  onContinue,
  sfxEnabled,
}: Screen4PuppiesProps) {
  const { puppies } = birthdayConfig;
  const [selectedPuppy, setSelectedPuppy] = useState<1 | 2 | 3 | null>(null);

  const handleSelect = (num: 1 | 2 | 3) => {
    setSelectedPuppy(num);
    playCardFlipSfx(sfxEnabled);
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#3B9AE1] uppercase shadow-xs">
        <Sparkles className="h-3.5 w-3.5 text-[#F7B801]" />
        {puppies.badge}
      </span>

      <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
        {puppies.heading}
      </h2>

      <p className="mt-2 max-w-xl text-sm font-medium text-[#5C4E5E] sm:text-base">
        {puppies.subtitle}
      </p>

      {/* 3 Animated Puppies */}
      <div className="mt-6 flex flex-wrap items-end justify-center gap-5 sm:gap-10">
        <AnimatedPuppy
          variant="sunny"
          hatColor="#FF8FAB"
          walking
          label="1 · Sunny Pup"
          onClick={() => handleSelect(1)}
        />
        <AnimatedPuppy
          variant="biscuit"
          hatColor="#B892FF"
          label="2 · Biscuit"
          onClick={() => handleSelect(2)}
        />
        <AnimatedPuppy
          variant="coco"
          hatColor="#7EC8E3"
          label="3 · Coco"
          onClick={() => handleSelect(3)}
        />
      </div>

      {/* Surprise Reveal Panel */}
      <div className="mt-6 min-h-[160px] w-full max-w-lg">
        <AnimatePresence mode="wait">
          {selectedPuppy === 1 && (
            <motion.div
              key="p1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border-3 border-white bg-white/92 p-6 shadow-lg"
            >
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[#D6336C]">
                {puppies.puppy1Title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C4E5E] sm:text-base">
                {puppies.puppy1Message}
              </p>
            </motion.div>
          )}

          {selectedPuppy === 2 && (
            <motion.div
              key="p2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border-3 border-white bg-white p-4 shadow-lg"
            >
              <div className="relative mx-auto aspect-[4/3] max-w-xs overflow-hidden rounded-2xl">
                <Image
                  src={puppies.puppy2Photo}
                  alt={puppies.puppy2Title}
                  fill
                  sizes="320px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
              <p className="font-handwritten mt-2 text-xl font-bold text-[#6B4E9B]">
                {puppies.puppy2Caption}
              </p>
            </motion.div>
          )}

          {selectedPuppy === 3 && (
            <motion.div
              key="p3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-3xl border-3 border-white bg-gradient-to-r from-[#DCF0FF] to-[#F3EDFF] p-6 shadow-lg"
            >
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[#3B9AE1]">
                {puppies.puppy3Title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2D232E] sm:text-base">
                {puppies.puppy3Secret}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#7EC8E3] to-[#B892FF] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(126,200,227,0.6)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{puppies.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
