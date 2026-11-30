"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, PartyPopper } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { AnimatedTeddyBear } from "@/components/AnimatedTeddyBear";
import { AnimatedPuppy } from "@/components/AnimatedPuppy";
import { BirthdayCake } from "@/components/BirthdayCake";
import { burstConfetti } from "@/components/ConfettiEffect";
import { playGiftOpenSfx } from "@/lib/sound";

interface Screen1WelcomeProps {
  onStart: () => void;
  sfxEnabled: boolean;
}

export function Screen1Welcome({ onStart, sfxEnabled }: Screen1WelcomeProps) {
  const { welcome, personName } = birthdayConfig;

  const handleStart = () => {
    burstConfetti();
    playGiftOpenSfx(sfxEnabled);
    onStart();
  };

  return (
    <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
      <motion.span
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-white bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#F7B801]" />
        {welcome.badge}
        <Sparkles className="h-3.5 w-3.5 text-[#B892FF]" />
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 16, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="font-[var(--font-display)] text-4xl leading-tight font-bold text-[#2D232E] sm:text-6xl"
      >
        {welcome.headingPrefix}{" "}
        <span className="bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#4EA8DE] bg-clip-text text-transparent">
          {personName.toUpperCase()}!
        </span>
      </motion.h1>

      <p className="mt-2 max-w-xl text-sm font-medium text-[#5C4E5E] sm:text-lg">
        {welcome.subtitle}
      </p>

      {/* Center Party Stage: Teddy + Framed Photo + Cake + 2 Puppies */}
      <div className="my-4 flex w-full flex-wrap items-end justify-center gap-3 sm:my-6 sm:gap-6">
        <div className="hidden md:block">
          <AnimatedTeddyBear size="sm" showGift showHat />
        </div>

        {/* Framed Portrait of Devaithalana */}
        <motion.div
          initial={{ opacity: 0, rotate: -3, scale: 0.9 }}
          animate={{ opacity: 1, rotate: -2, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative w-36 rounded-2xl border-4 border-white bg-[#FFE4EE] p-2 shadow-xl sm:w-44"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-white">
            <Image
              src={welcome.featuredPhoto}
              alt={personName}
              fill
              priority
              sizes="180px"
              className="object-cover object-[50%_20%]"
            />
          </div>
          <p className="font-handwritten mt-1.5 text-lg font-bold text-[#D6336C]">
            {personName}
          </p>
        </motion.div>

        {/* Birthday Cake + Two Puppies */}
        <div className="flex flex-col items-center">
          <BirthdayCake
            personName={personName}
            litCandles={[true, true, true, true, true]}
            compact
          />
          <div className="-mt-3 flex items-center gap-2 sm:gap-4">
            <AnimatedPuppy variant="sunny" hatColor="#FF8FAB" className="scale-75" />
            <AnimatedPuppy variant="biscuit" hatColor="#7EC8E3" className="scale-75" />
          </div>
        </div>
      </div>

      {/* Main Party CTA */}
      <motion.button
        type="button"
        onClick={handleStart}
        whileHover={{ scale: 1.07, y: -3 }}
        whileTap={{ scale: 0.95 }}
        className="group inline-flex cursor-pointer items-center gap-3 rounded-full border-3 border-white bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#7EC8E3] px-9 py-4 text-base font-bold tracking-wide text-white shadow-[0_18px_40px_-10px_rgba(255,107,157,0.65)] transition focus-visible:outline-2 focus-visible:outline-[#FF6B9D] sm:text-lg"
      >
        <Sparkles className="h-5 w-5 animate-pulse text-[#FFE680]" />
        <span>{welcome.ctaLabel}</span>
        <PartyPopper className="h-5 w-5 transition-transform group-hover:rotate-12" />
      </motion.button>
    </div>
  );
}
