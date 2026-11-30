"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, PartyPopper } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { burstConfetti } from "@/lib/confetti";
import { playGiftOpenSfx } from "@/lib/sound";

interface Screen1WelcomeProps {
  onCelebrate: () => void;
  sfxEnabled: boolean;
}

export function Screen1Welcome({ onCelebrate, sfxEnabled }: Screen1WelcomeProps) {
  const { welcome, personName } = birthdayConfig;
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const attemptPlay = async () => {
      try {
        await video.play();
      } catch {
        // Fallback to muted autoplay if browser blocks unmuted playback on initial load
        video.muted = true;
        video.play().catch(() => {});
      }
    };

    attemptPlay();
  }, []);

  const handleClick = () => {
    burstConfetti();
    playGiftOpenSfx(sfxEnabled);
    onCelebrate();
  };

  return (
    <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center text-center">
      {/* Floating Star & Sparkle Accents */}
      <motion.span
        aria-hidden="true"
        animate={{ y: [-6, 6, -6], rotate: [0, 15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-white bg-white/85 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-sm backdrop-blur-md"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#F7B801]" />
        {welcome.badge}
        <Sparkles className="h-3.5 w-3.5 text-[#B892FF]" />
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 18, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="font-[var(--font-display)] text-4xl leading-[1.08] font-bold tracking-tight text-[#2D232E] sm:text-6xl lg:text-7xl"
      >
        {welcome.headingPrefix}{" "}
        <span className="bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#4EA8DE] bg-clip-text text-transparent">
          {personName.toUpperCase()}!
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.12 }}
        className="mt-4 max-w-xl text-base font-medium text-[#5C4E5E] sm:text-xl"
      >
        {welcome.subtitle}
      </motion.p>

      {/* Centerpiece Birthday Video */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="my-5 w-full max-w-xs overflow-hidden rounded-3xl border-4 border-white bg-black shadow-[0_22px_50px_-14px_rgba(184,146,255,0.5)] sm:my-7 sm:max-w-sm"
      >
        <video
          ref={videoRef}
          src={welcome.videoSrc}
          autoPlay
          playsInline
          controls
          loop
          className="aspect-[9/12] w-full object-contain"
        />
      </motion.div>

      {/* Large Animated Party CTA */}
      <motion.button
        type="button"
        onClick={handleClick}
        whileHover={{ scale: 1.07, y: -3 }}
        whileTap={{ scale: 0.95 }}
        className="group relative inline-flex cursor-pointer items-center gap-3 rounded-full border-3 border-white bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#7EC8E3] px-9 py-4 text-lg font-bold tracking-wide text-white shadow-[0_18px_40px_-10px_rgba(255,107,157,0.65)] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B9D]"
      >
        <Sparkles className="h-5 w-5 animate-pulse text-[#FFE680]" />
        <span>{welcome.ctaLabel}</span>
        <PartyPopper className="h-5 w-5 transition-transform group-hover:rotate-12" />
      </motion.button>
    </div>
  );
}
