"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, RotateCcw, Images, PartyPopper } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { BirthdayCake } from "@/components/BirthdayCake";
import { AnimatedTeddyBear } from "@/components/AnimatedTeddyBear";
import { AnimatedPuppy } from "@/components/AnimatedPuppy";
import { Fireworks } from "@/components/Fireworks";
import { finaleFireworks } from "@/components/ConfettiEffect";
import { playFinaleFanfareSfx } from "@/lib/sound";

interface Screen9FinaleProps {
  onCelebrateAgain: () => void;
  onReplayBirthday: () => void;
  onBackToMemories: () => void;
  sfxEnabled: boolean;
}

export function Screen9Finale({
  onCelebrateAgain,
  onReplayBirthday,
  onBackToMemories,
  sfxEnabled,
}: Screen9FinaleProps) {
  const { finale, personName, scrapbook } = birthdayConfig;
  const collagePhotos = scrapbook.photos.slice(0, 6);

  useEffect(() => {
    finaleFireworks();
    playFinaleFanfareSfx(sfxEnabled);
  }, [sfxEnabled]);

  return (
    <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
      <Fireworks />

      {/* Floating Collage Photos Around the Finale */}
      <div className="pointer-events-none hidden lg:block" aria-hidden="true">
        {collagePhotos.slice(0, 4).map((photo, idx) => {
          const positions = [
            "top-2 left-0 -rotate-6",
            "top-2 right-0 rotate-6",
            "bottom-12 left-2 rotate-4",
            "bottom-12 right-2 -rotate-4",
          ];
          return (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.95, scale: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: idx * 0.1 },
                y: { duration: 4 + idx, repeat: Infinity, ease: "easeInOut" },
              }}
              className={`absolute ${positions[idx]} w-28 rounded-xl border-2 border-white bg-white p-1.5 shadow-xl`}
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="112px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs">
        <Sparkles className="h-3.5 w-3.5 text-[#F7B801]" />
        {finale.badge}
      </span>

      <motion.h2
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65 }}
        className="relative z-10 mt-3 max-w-3xl font-[var(--font-display)] text-4xl leading-tight font-bold sm:text-6xl"
      >
        <span className="bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#4EA8DE] bg-clip-text text-transparent">
          {finale.headingPrefix} {personName.toUpperCase()}!
        </span>
      </motion.h2>

      <p className="relative z-10 mt-3 max-w-xl text-sm font-semibold text-[#5C4E5E] sm:text-lg">
        {finale.subtitle}
      </p>

      {/* Cake + Teddy + Puppies Celebrating Together */}
      <div className="relative z-10 my-4 flex flex-wrap items-end justify-center gap-2 sm:gap-5">
        <AnimatedTeddyBear size="sm" isCelebrating showHat />
        <BirthdayCake
          personName={personName}
          litCandles={[true, true, true, true, true]}
          compact
        />
        <AnimatedPuppy variant="sunny" hatColor="#FF8FAB" className="scale-75" />
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            finaleFireworks();
            playFinaleFanfareSfx(sfxEnabled);
            onCelebrateAgain();
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#7EC8E3] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_32px_-8px_rgba(255,107,157,0.6)] transition hover:-translate-y-0.5 hover:brightness-105"
        >
          <PartyPopper className="h-4 w-4" />
          <span>{finale.celebrateAgainLabel}</span>
        </button>

        <button
          type="button"
          onClick={onReplayBirthday}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-white/95 px-6 py-3.5 text-sm font-bold text-[#D6336C] shadow-md transition hover:bg-white"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{finale.replayBirthdayLabel}</span>
        </button>

        <button
          type="button"
          onClick={onBackToMemories}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-white/95 px-6 py-3.5 text-sm font-bold text-[#6B4E9B] shadow-md transition hover:bg-white"
        >
          <Images className="h-4 w-4" />
          <span>{finale.backToMemoriesLabel}</span>
        </button>
      </div>
    </div>
  );
}
