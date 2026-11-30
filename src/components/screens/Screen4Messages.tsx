"use client";

import { useState } from "react";
import { Heart, ArrowRight } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { GreetingCard } from "@/components/GreetingCard";
import { playCardFlipSfx } from "@/lib/sound";

interface Screen4MessagesProps {
  onContinue: () => void;
  sfxEnabled: boolean;
}

export function Screen4Messages({
  onContinue,
  sfxEnabled,
}: Screen4MessagesProps) {
  const { messagesScreen } = birthdayConfig;
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const handleToggle = (id: string) => {
    playCardFlipSfx(sfxEnabled);
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/85 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#8B5CF6] uppercase shadow-xs">
          <Heart className="h-3.5 w-3.5 fill-[#FF6B9D] text-[#FF6B9D]" />
          {messagesScreen.badge}
        </span>
        <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
          {messagesScreen.heading}
        </h2>
        <p className="mt-2 text-sm font-medium text-[#5C4E5E] sm:text-base">
          {messagesScreen.subtitle}
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {messagesScreen.cards.map((card, index) => (
          <GreetingCard
            key={card.id}
            card={card}
            index={index}
            isFlipped={!!flipped[card.id]}
            onToggle={() => handleToggle(card.id)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-10 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#8B5CF6] to-[#FF6B9D] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(139,92,246,0.55)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{messagesScreen.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
