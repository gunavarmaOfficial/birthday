"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ArrowRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { AnimatedTeddyBear } from "@/components/AnimatedTeddyBear";
import { burstConfetti } from "@/components/ConfettiEffect";
import { playCardFlipSfx, playGiftOpenSfx } from "@/lib/sound";

interface Screen3TeddyProps {
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen3Teddy({ onContinue, sfxEnabled }: Screen3TeddyProps) {
  const { teddy } = birthdayConfig;
  const [isHugging, setIsHugging] = useState(false);
  const [activeReveal, setActiveReveal] = useState<"hug" | "gift" | "heart">(
    "hug"
  );

  const handleTeddyClick = () => {
    setIsHugging(true);
    setActiveReveal("hug");
    playCardFlipSfx(sfxEnabled);
    setTimeout(() => setIsHugging(false), 1200);
  };

  const handleGiftClick = () => {
    setActiveReveal("gift");
    burstConfetti();
    playGiftOpenSfx(sfxEnabled);
  };

  const handleHeartClick = () => {
    setActiveReveal("heart");
    playCardFlipSfx(sfxEnabled);
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs">
        <Heart className="h-3.5 w-3.5 fill-[#FF6B9D] text-[#FF6B9D]" />
        {teddy.badge}
      </span>

      <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
        {teddy.heading}
      </h2>

      <p className="mt-2 text-xs font-semibold text-[#6E5C70] sm:text-sm">
        Tap Teddy for a hug · Tap the heart balloon for a photo · Tap the gift for a note
      </p>

      {/* Interactive Teddy Stage */}
      <div className="mt-8 flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-center">
        <div className="relative flex items-center justify-center rounded-[2.5rem] border-3 border-white bg-white/75 px-10 py-8 shadow-[0_24px_55px_-18px_rgba(255,107,157,0.4)] backdrop-blur-md">
          <AnimatedTeddyBear
            size="lg"
            isHugging={isHugging}
            showHat
            showGift
            showHeartBalloon
            onTeddyClick={handleTeddyClick}
            onGiftClick={handleGiftClick}
            onHeartClick={handleHeartClick}
          />
        </div>

        {/* Dynamic Reveal Card */}
        <div className="w-full max-w-sm">
          <AnimatePresence mode="wait">
            {activeReveal === "hug" && (
              <motion.div
                key="hug-card"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-3xl border-3 border-white bg-white/90 p-6 shadow-lg"
              >
                <Sparkles className="mx-auto h-7 w-7 text-[#FF6B9D]" />
                <p className="mt-3 font-[var(--font-display)] text-2xl font-bold text-[#2D232E]">
                  {teddy.hugMessage}
                </p>
                <p className="mt-2 text-xs font-semibold text-[#8A798D]">
                  {isHugging ? "Big warm teddy hug sent!" : "Tap Teddy anytime for another hug!"}
                </p>
              </motion.div>
            )}

            {activeReveal === "gift" && (
              <motion.div
                key="gift-card"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl border-3 border-white bg-gradient-to-br from-[#F3EDFF] to-[#FFF0F6] p-6 shadow-lg"
              >
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#6B4E9B]">
                  {teddy.giftRevealTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2D232E]">
                  {teddy.giftRevealMessage}
                </p>
              </motion.div>
            )}

            {activeReveal === "heart" && (
              <motion.div
                key="heart-card"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl border-3 border-white bg-white p-4 shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={teddy.heartPhoto}
                    alt={teddy.heartRevealTitle}
                    fill
                    sizes="340px"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
                <p className="font-handwritten mt-2.5 text-2xl font-bold text-[#D6336C]">
                  {teddy.heartRevealTitle}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(255,107,157,0.55)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{teddy.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
