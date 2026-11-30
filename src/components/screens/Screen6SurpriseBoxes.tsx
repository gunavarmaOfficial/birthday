"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, X, Sparkles, ArrowRight } from "lucide-react";
import { birthdayConfig, type SurpriseBoxItem } from "@/config/birthday";
import { burstConfetti } from "@/lib/confetti";
import { playGiftOpenSfx } from "@/lib/sound";

interface Screen6SurpriseBoxesProps {
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen6SurpriseBoxes({
  onContinue,
  sfxEnabled,
}: Screen6SurpriseBoxesProps) {
  const { surpriseBoxesScreen } = birthdayConfig;
  const [openedBox, setOpenedBox] = useState<SurpriseBoxItem | null>(null);

  const handleOpenBox = (box: SurpriseBoxItem) => {
    setOpenedBox(box);
    burstConfetti();
    playGiftOpenSfx(sfxEnabled);
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/85 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#3B9AE1] uppercase shadow-xs">
          <Gift className="h-3.5 w-3.5" />
          {surpriseBoxesScreen.badge}
        </span>
        <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
          {surpriseBoxesScreen.heading}
        </h2>
        <p className="mt-2 text-sm font-medium text-[#5C4E5E] sm:text-base">
          {surpriseBoxesScreen.subtitle}
        </p>
      </div>

      {/* Interactive Surprise Boxes Grid */}
      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {surpriseBoxesScreen.boxes.map((box, index) => (
          <motion.button
            key={box.id}
            type="button"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={{ y: -8, scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleOpenBox(box)}
            className="group relative flex cursor-pointer flex-col items-center rounded-[2rem] border-3 border-white bg-white/85 p-6 text-center shadow-[0_18px_38px_-14px_rgba(45,35,46,0.18)] backdrop-blur-md transition-shadow hover:shadow-[0_24px_50px_-14px_rgba(184,146,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B9D]"
          >
            {/* Mini 3D Gift Box Illustration */}
            <div className="relative my-3 h-28 w-28">
              {/* Lid */}
              <div
                className="relative z-10 mx-auto h-7 w-[108%] -ml-[4%] rounded-xl border-2 border-white/80 shadow-sm transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-3"
                style={{ backgroundColor: box.boxColor }}
              >
                <div
                  className="mx-auto h-full w-4"
                  style={{ backgroundColor: box.ribbonColor }}
                />
              </div>
              {/* Base */}
              <div
                className="relative mx-auto -mt-1 h-20 w-full overflow-hidden rounded-b-2xl border-2 border-t-0 border-white/80 shadow-md"
                style={{ backgroundColor: box.boxColor }}
              >
                <div
                  className="mx-auto h-full w-4"
                  style={{ backgroundColor: box.ribbonColor }}
                />
                <div
                  className="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2"
                  style={{ backgroundColor: box.ribbonColor }}
                />
              </div>
            </div>

            <h3 className="mt-2 font-[var(--font-display)] text-xl font-bold text-[#2D232E]">
              {box.title}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#8A798D]">
              {box.subtitle}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#FFF0F6] px-3.5 py-1 text-xs font-bold text-[#D6336C]">
              <Sparkles className="h-3 w-3" />
              Tap to open
            </span>
          </motion.button>
        ))}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-10 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#7EC8E3] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(184,146,255,0.6)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{surpriseBoxesScreen.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>

      {/* Revealed Surprise Modal */}
      <AnimatePresence>
        {openedBox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenedBox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={openedBox.memoryTitle}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D232E]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border-4 border-white bg-white p-5 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                onClick={() => setOpenedBox(null)}
                aria-label="Close surprise"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFF0F6] text-[#D6336C] transition hover:bg-[#FFD6E8]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#FFF5F8]">
                <Image
                  src={openedBox.photo}
                  alt={openedBox.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, 480px"
                  className="object-cover object-[50%_20%]"
                />
              </div>

              <div className="mt-5 text-center">
                <span className="inline-block rounded-full bg-[#F3EDFF] px-3 py-1 text-xs font-bold tracking-wider text-[#6B4E9B] uppercase">
                  {openedBox.date}
                </span>
                <h3 className="mt-2 font-[var(--font-display)] text-2xl font-bold text-[#2D232E]">
                  {openedBox.memoryTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4E5E] sm:text-base">
                  {openedBox.memoryMessage}
                </p>
                <button
                  type="button"
                  onClick={() => setOpenedBox(null)}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2D232E] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#433445]"
                >
                  Back to Surprise Boxes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
