"use client";

import { Sparkles, ArrowRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { BalloonPopGame } from "@/components/BalloonPopGame";

interface Screen5BalloonsProps {
  poppedIds: string[];
  onPopBalloon: (id: string) => void;
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen5Balloons({
  poppedIds,
  onPopBalloon,
  onContinue,
  sfxEnabled,
}: Screen5BalloonsProps) {
  const { balloons } = birthdayConfig;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
      <div className="mb-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs">
          <Sparkles className="h-3.5 w-3.5 text-[#F7B801]" />
          {balloons.badge}
        </span>
        <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
          {balloons.heading}
        </h2>
        <p className="mt-2 text-sm font-medium text-[#5C4E5E] sm:text-base">
          {balloons.subtitle}
        </p>
      </div>

      <BalloonPopGame
        items={balloons.items}
        poppedIds={poppedIds}
        onPopBalloon={onPopBalloon}
        sfxEnabled={sfxEnabled}
      />

      <button
        type="button"
        onClick={onContinue}
        className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(255,107,157,0.55)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{balloons.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
