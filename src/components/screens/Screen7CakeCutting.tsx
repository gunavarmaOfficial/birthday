"use client";

import { Sparkles, ArrowRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { CakeCuttingInteraction } from "@/components/CakeCuttingInteraction";

interface Screen7CakeCuttingProps {
  isLit: boolean;
  isCut: boolean;
  onLitChange: (lit: boolean) => void;
  onCutComplete: () => void;
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen7CakeCutting({
  isLit,
  isCut,
  onLitChange,
  onCutComplete,
  onContinue,
  sfxEnabled,
}: Screen7CakeCuttingProps) {
  const { cake, personName } = birthdayConfig;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs">
        <Sparkles className="h-3.5 w-3.5 text-[#F7B801]" />
        {cake.badge}
      </span>

      <h2 className="mt-3 mb-6 font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
        {cake.heading}
      </h2>

      <div className="w-full rounded-[2.25rem] border-3 border-white bg-white/75 p-6 shadow-[0_24px_60px_-20px_rgba(184,146,255,0.4)] backdrop-blur-xl sm:p-10">
        <CakeCuttingInteraction
          personName={personName}
          lightLabel={cake.lightButtonLabel}
          cutPrompt={cake.cutPrompt}
          dragHint={cake.dragHint}
          doneMessage={cake.doneMessage}
          isLit={isLit}
          isCut={isCut}
          onLitChange={onLitChange}
          onCutComplete={onCutComplete}
          sfxEnabled={sfxEnabled}
        />
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(255,107,157,0.55)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{cake.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
