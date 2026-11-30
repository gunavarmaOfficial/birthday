"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RotateCcw, Images, Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { BirthdayCake } from "@/components/BirthdayCake";
import { finaleFireworks } from "@/lib/confetti";
import { playFinaleFanfareSfx } from "@/lib/sound";

interface Screen7FinaleProps {
  onCelebrateAgain: () => void;
  onBackToMemories: () => void;
  sfxEnabled: boolean;
}

export function Screen7Finale({
  onCelebrateAgain,
  onBackToMemories,
  sfxEnabled,
}: Screen7FinaleProps) {
  const { finale, scrapbook } = birthdayConfig;
  const floatingPhotos = scrapbook.photos.slice(0, 4);

  useEffect(() => {
    finaleFireworks();
    playFinaleFanfareSfx(sfxEnabled);
  }, [sfxEnabled]);

  return (
    <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
      {/* Floating Polaroids Around the Finale */}
      <div
        className="pointer-events-none hidden lg:block"
        aria-hidden="true"
      >
        {floatingPhotos.map((photo, idx) => {
          const positions = [
            "top-6 left-2 -rotate-6",
            "top-10 right-2 rotate-6",
            "bottom-8 left-4 rotate-4",
            "bottom-8 right-4 -rotate-4",
          ];
          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.95, scale: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: idx * 0.12 },
                y: { duration: 4 + idx, repeat: Infinity, ease: "easeInOut" },
              }}
              className={`absolute ${positions[idx]} w-32 rounded-xl border-2 border-white bg-white p-2 shadow-xl`}
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="128px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs">
        <Sparkles className="h-3.5 w-3.5 text-[#F7B801]" />
        {finale.badge}
      </span>

      <motion.h2
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65 }}
        className="mt-4 max-w-3xl font-[var(--font-display)] text-4xl leading-[1.08] font-bold sm:text-6xl"
      >
        <span className="bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#4EA8DE] bg-clip-text text-transparent">
          {finale.heading}
        </span>
      </motion.h2>

      <p className="mt-4 max-w-xl text-base font-semibold text-[#2D232E] sm:text-xl">
        {finale.subtitle}
      </p>

      <div className="my-4">
        <BirthdayCake compact litCandles={[true, true, true, true, true]} />
      </div>

      <p className="max-w-lg rounded-2xl border-2 border-white bg-white/80 px-6 py-4 text-sm leading-relaxed font-medium text-[#5C4E5E] shadow-sm backdrop-blur-md sm:text-base">
        {finale.closingMessage}
      </p>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => {
            finaleFireworks();
            onCelebrateAgain();
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#7EC8E3] px-8 py-4 text-base font-bold text-white shadow-[0_14px_32px_-8px_rgba(255,107,157,0.6)] transition hover:-translate-y-0.5 hover:brightness-105"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{finale.celebrateAgainLabel}</span>
        </button>

        <button
          type="button"
          onClick={onBackToMemories}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-white/90 px-7 py-4 text-sm font-bold text-[#6B4E9B] shadow-md transition hover:bg-white"
        >
          <Images className="h-4 w-4" />
          <span>{finale.backToMemoriesLabel}</span>
        </button>
      </div>
    </div>
  );
}
