"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { GiftBox } from "@/components/GiftBox";
import { burstConfetti } from "@/lib/confetti";
import { playGiftOpenSfx } from "@/lib/sound";

interface Screen2GiftProps {
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen2Gift({ onContinue, sfxEnabled }: Screen2GiftProps) {
  const { giftScreen } = birthdayConfig;
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    burstConfetti();
    playGiftOpenSfx(sfxEnabled);
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/85 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#8B5CF6] uppercase shadow-xs">
        <Sparkles className="h-3.5 w-3.5 text-[#F7B801]" />
        {giftScreen.badge}
      </span>

      <h2 className="font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
        {giftScreen.heading}
      </h2>

      <div className="mt-8 w-full">
        <GiftBox
          isOpen={isOpen}
          onOpen={handleOpen}
          prompt={giftScreen.prompt}
          revealedTitle={giftScreen.revealedTitle}
          revealedMessage={giftScreen.revealedMessage}
          photo={giftScreen.photo}
          alt={giftScreen.alt}
          continueLabel={giftScreen.continueLabel}
          onContinue={onContinue}
        />
      </div>
    </div>
  );
}
