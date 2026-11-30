"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { BalloonSurpriseItem } from "@/config/birthday";
import { FloatingBalloon } from "./FloatingBalloon";
import { popConfettiAt, burstConfetti } from "./ConfettiEffect";
import { playBalloonPopSfx } from "@/lib/sound";

interface BalloonPopGameProps {
  items: BalloonSurpriseItem[];
  poppedIds: string[];
  onPopBalloon: (id: string) => void;
  sfxEnabled: boolean;
}

export function BalloonPopGame({
  items,
  poppedIds,
  onPopBalloon,
  sfxEnabled,
}: BalloonPopGameProps) {
  const discoveredCount = poppedIds.length;
  const allPopped = discoveredCount === items.length;

  const handlePop = (
    item: BalloonSurpriseItem,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (poppedIds.includes(item.id)) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (rect.left + rect.width / 2) / window.innerWidth;
    const yRatio = (rect.top + rect.height / 2) / window.innerHeight;

    popConfettiAt(xRatio, yRatio, item.color);
    playBalloonPopSfx(sfxEnabled);
    onPopBalloon(item.id);

    if (discoveredCount + 1 === items.length) {
      setTimeout(() => burstConfetti(), 260);
    }
  };

  return (
    <div className="flex w-full flex-col items-center">
      {/* Progress Counter */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-white bg-white/90 px-5 py-2 text-sm font-bold text-[#6B4E9B] shadow-sm">
        <Sparkles className="h-4 w-4 text-[#F7B801]" />
        <span>
          Surprises discovered: {discoveredCount}/{items.length}
        </span>
      </div>

      {allPopped && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6 rounded-2xl border-2 border-white bg-gradient-to-r from-[#FFE4EE] via-[#F7F2FF] to-[#FFF6EB] px-6 py-3 text-center text-sm font-bold text-[#D6336C] shadow-sm"
        >
          Amazing! You popped every balloon and found all 10 surprises!
        </motion.div>
      )}

      {/* Balloons / Revealed Cards Grid */}
      <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((item, idx) => {
          const isPopped = poppedIds.includes(item.id);

          return (
            <div
              key={item.id}
              className="flex min-h-[170px] items-center justify-center"
            >
              {!isPopped ? (
                <FloatingBalloon
                  item={item}
                  index={idx}
                  isPopped={false}
                  onPop={(e) => handlePop(item, e)}
                />
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.65, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 240, damping: 18 }}
                  className="flex h-full w-full flex-col justify-between rounded-2xl border-2 border-white bg-white/92 p-3 text-center shadow-md"
                >
                  {item.photo && (
                    <div className="relative mb-2 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FFF5F8]">
                      <Image
                        src={item.photo}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 45vw, 180px"
                        className="object-cover object-[50%_20%]"
                      />
                    </div>
                  )}
                  <h4 className="font-[var(--font-display)] text-sm font-bold text-[#D6336C]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-snug text-[#5C4E5E]">
                    {item.text}
                  </p>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
