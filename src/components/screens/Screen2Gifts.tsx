"use client";

import { Gift, ArrowRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { GiftBox } from "@/components/GiftBox";
import { burstConfetti } from "@/components/ConfettiEffect";
import { playGiftOpenSfx } from "@/lib/sound";

interface Screen2GiftsProps {
  openedIds: string[];
  onOpenGift: (id: string) => void;
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen2Gifts({
  openedIds,
  onOpenGift,
  onContinue,
  sfxEnabled,
}: Screen2GiftsProps) {
  const { gifts } = birthdayConfig;

  const handleOpen = (id: string) => {
    if (!openedIds.includes(id)) {
      burstConfetti();
      playGiftOpenSfx(sfxEnabled);
      onOpenGift(id);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/90 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs">
          <Gift className="h-3.5 w-3.5" />
          {gifts.badge}
        </span>
        <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
          {gifts.heading}
        </h2>
        <p className="mt-2 text-sm font-medium text-[#5C4E5E] sm:text-base">
          {gifts.subtitle}
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {gifts.items.map((item, idx) => (
          <GiftBox
            key={item.id}
            item={item}
            index={idx}
            isOpen={openedIds.includes(item.id)}
            onOpen={() => handleOpen(item.id)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-9 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(255,107,157,0.55)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{gifts.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
