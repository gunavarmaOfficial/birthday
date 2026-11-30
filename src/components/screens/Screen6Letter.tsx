"use client";

import { Heart, ArrowRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { InteractiveEnvelope } from "@/components/InteractiveEnvelope";
import { playCardFlipSfx } from "@/lib/sound";

interface Screen6LetterProps {
  isOpen: boolean;
  onSetOpen: (open: boolean) => void;
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen6Letter({
  isOpen,
  onSetOpen,
  onContinue,
  sfxEnabled,
}: Screen6LetterProps) {
  const { letter } = birthdayConfig;

  const handleOpen = () => {
    playCardFlipSfx(sfxEnabled);
    onSetOpen(true);
  };

  const handleClose = () => {
    playCardFlipSfx(sfxEnabled);
    onSetOpen(false);
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs">
        <Heart className="h-3.5 w-3.5 fill-[#FF6B9D] text-[#FF6B9D]" />
        {letter.badge}
      </span>

      <h2 className="mt-3 mb-8 font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
        {letter.heading}
      </h2>

      <InteractiveEnvelope
        isOpen={isOpen}
        onOpen={handleOpen}
        onClose={handleClose}
        openButtonLabel={letter.openButtonLabel}
        closeButtonLabel={letter.closeButtonLabel}
        lines={letter.lines}
      />

      <button
        type="button"
        onClick={onContinue}
        className="mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(255,107,157,0.55)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{letter.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
