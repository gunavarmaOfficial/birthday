"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Utensils, Sparkles } from "lucide-react";
import { BirthdayCake } from "./BirthdayCake";
import { AnimatedTeddyBear } from "./AnimatedTeddyBear";
import { cakeConfetti } from "./ConfettiEffect";
import { playCakeCutSfx, playGiftOpenSfx } from "@/lib/sound";

interface CakeCuttingInteractionProps {
  personName: string;
  lightLabel: string;
  cutPrompt: string;
  dragHint: string;
  doneMessage: string;
  isLit: boolean;
  isCut: boolean;
  onLitChange: (lit: boolean) => void;
  onCutComplete: () => void;
  sfxEnabled: boolean;
}

export function CakeCuttingInteraction({
  personName,
  lightLabel,
  cutPrompt,
  dragHint,
  doneMessage,
  isLit,
  isCut,
  onLitChange,
  onCutComplete,
  sfxEnabled,
}: CakeCuttingInteractionProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: 5 }, () => isLit)
  );
  const [slicing, setSlicing] = useState(false);
  const [knifeX, setKnifeX] = useState(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);

  const handleLightCandles = () => {
    playGiftOpenSfx(sfxEnabled);
    litCandles.forEach((_, idx) => {
      setTimeout(() => {
        setLitCandles((prev) => {
          const next = [...prev];
          next[idx] = true;
          return next;
        });
        if (idx === litCandles.length - 1) {
          onLitChange(true);
        }
      }, idx * 140);
    });
  };

  const triggerCut = () => {
    if (isCut || slicing) return;
    setSlicing(true);
    playCakeCutSfx(sfxEnabled);
    setTimeout(() => {
      setSlicing(false);
      onCutComplete();
      cakeConfetti();
    }, 550);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isLit || isCut) return;
    draggingRef.current = true;
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || isCut) return;
    const delta = Math.max(-70, Math.min(70, e.clientX - startXRef.current));
    setKnifeX(delta);
    if (Math.abs(delta) > 42) {
      draggingRef.current = false;
      triggerCut();
    }
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    setKnifeX(0);
  };

  return (
    <div className="flex w-full flex-col items-center">
      {/* Cake + Celebrating Teddy Side by Side */}
      <div className="relative flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10">
        <div className="relative">
          <BirthdayCake
            personName={personName}
            litCandles={litCandles}
            isCut={isCut}
          />

          {/* Interactive Draggable / Clickable Knife Overlay */}
          {isLit && !isCut && (
            <motion.div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onClick={triggerCut}
              animate={
                slicing
                  ? { y: [0, 58, 0], rotate: [-15, -35, -15] }
                  : { x: knifeX, y: [0, -6, 0] }
              }
              transition={{
                duration: slicing ? 0.5 : 2,
                repeat: slicing ? 0 : Infinity,
                ease: "easeInOut",
              }}
              title={dragHint}
              className="absolute -top-6 right-2 z-30 flex cursor-grab items-center gap-1 rounded-full border-2 border-white bg-white/90 px-3 py-1.5 shadow-lg active:cursor-grabbing"
            >
              <svg width="46" height="20" viewBox="0 0 60 24" fill="none">
                <path
                  d="M2 14 L38 6 L40 16 L4 18 Z"
                  fill="#E2E8F0"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <rect x="39" y="8" width="18" height="8" rx="4" fill="#FF6B9D" />
              </svg>
              <span className="text-[11px] font-bold text-[#D6336C]">
                Drag / Tap
              </span>
            </motion.div>
          )}
        </div>

        {/* Excited Teddy Bear Standing Beside the Cake */}
        <div className="hidden sm:block">
          <AnimatedTeddyBear
            size="md"
            isCelebrating={isCut}
            isHugging={isLit && !isCut}
            showHat
          />
        </div>
      </div>

      {/* Step Controls */}
      <div className="mt-7 flex flex-col items-center gap-3">
        {!isLit && (
          <button
            type="button"
            onClick={handleLightCandles}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-white bg-gradient-to-r from-[#F7B801] via-[#FFA07A] to-[#FF6B9D] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(247,184,1,0.6)] transition hover:-translate-y-0.5 hover:scale-105"
          >
            <Flame className="h-5 w-5" />
            <span>{lightLabel}</span>
          </button>
        )}

        {isLit && !isCut && (
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={triggerCut}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(255,107,157,0.55)] transition hover:-translate-y-0.5 hover:scale-105"
            >
              <Utensils className="h-5 w-5" />
              <span>{cutPrompt}</span>
            </button>
            <p className="text-xs font-semibold text-[#6E5C70]">{dragHint}</p>
          </div>
        )}

        <AnimatePresence>
          {isCut && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="rounded-2xl border-2 border-white bg-gradient-to-r from-[#FFE4EE] via-[#F7F2FF] to-[#FFF6EB] px-7 py-4 text-center shadow-md"
            >
              <p className="inline-flex items-center gap-2 font-[var(--font-display)] text-2xl font-bold text-[#D6336C]">
                <Sparkles className="h-5 w-5 text-[#F7B801]" />
                {doneMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
