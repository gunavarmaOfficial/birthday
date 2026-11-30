"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Sparkles, ArrowRight } from "lucide-react";

interface GiftBoxProps {
  isOpen: boolean;
  onOpen: () => void;
  prompt: string;
  revealedTitle: string;
  revealedMessage: string;
  photo: string;
  alt: string;
  continueLabel: string;
  onContinue: () => void;
}

export function GiftBox({
  isOpen,
  onOpen,
  prompt,
  revealedTitle,
  revealedMessage,
  photo,
  alt,
  continueLabel,
  onContinue,
}: GiftBoxProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="closed-gift"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.12, y: -20 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center py-4"
          >
            <motion.button
              type="button"
              onClick={onOpen}
              whileHover={{ scale: 1.06, rotate: [-1, 1.5, -1] }}
              whileTap={{ scale: 0.95 }}
              aria-label={prompt}
              className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#FF6B9D]"
            >
              {/* Soft rainbow aura */}
              <div className="absolute inset-0 -z-10 scale-125 rounded-full bg-gradient-to-tr from-[#FFD6E8]/70 via-[#FFE699]/60 to-[#D6EEFF]/70 blur-2xl transition-transform duration-500 group-hover:scale-150" />

              {/* 3D-Style Birthday Gift Box */}
              <div className="relative h-52 w-52 sm:h-60 sm:w-60">
                {/* Bouncing Lid + Bow */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 mx-auto h-14 w-[108%] -ml-[4%] rounded-2xl border-2 border-white/70 bg-gradient-to-b from-[#FF9EBB] to-[#FF6B9D] shadow-[0_10px_24px_-6px_rgba(255,107,157,0.5)]"
                >
                  {/* Gold Ribbon Bow */}
                  <div className="absolute -top-8 left-1/2 flex -translate-x-1/2 items-end gap-1">
                    <div className="h-8 w-9 -rotate-15 rounded-full border-[5px] border-[#FFE066] bg-[#FFF8D6]/50 shadow-sm" />
                    <div className="h-8 w-9 rotate-15 rounded-full border-[5px] border-[#FFE066] bg-[#FFF8D6]/50 shadow-sm" />
                  </div>
                  <div className="mx-auto h-full w-8 bg-gradient-to-b from-[#FFE680] to-[#F7B801]" />
                </motion.div>

                {/* Box Base */}
                <div className="relative mx-auto -mt-1.5 h-38 w-full overflow-hidden rounded-b-3xl border-2 border-t-0 border-white/70 bg-gradient-to-b from-[#FF8FAB] to-[#FB6F92] shadow-[0_24px_45px_-14px_rgba(251,111,146,0.55)] sm:h-44">
                  {/* Vertical Ribbon */}
                  <div className="mx-auto h-full w-8 bg-gradient-to-b from-[#FFE680] to-[#F7B801]" />
                  {/* Horizontal Ribbon */}
                  <div className="absolute inset-x-0 top-1/2 h-7 -translate-y-1/2 bg-gradient-to-r from-[#FFE680] via-[#FFF3B0] to-[#F7B801] opacity-95" />
                  {/* Decorative Polka Dots */}
                  <span className="absolute top-5 left-5 h-3 w-3 rounded-full bg-white/45" />
                  <span className="absolute right-6 bottom-6 h-4 w-4 rounded-full bg-white/40" />
                </div>
              </div>

              <span className="mt-8 inline-flex items-center gap-2.5 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#7EC8E3] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_28px_-8px_rgba(184,146,255,0.65)] transition-transform group-hover:scale-105">
                <Gift className="h-5 w-5" />
                {prompt}
              </span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="opened-gift"
            initial={{ opacity: 0, scale: 0.85, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="w-full overflow-hidden rounded-[2rem] border-4 border-white bg-white/90 p-5 shadow-[0_28px_65px_-20px_rgba(184,146,255,0.45)] backdrop-blur-xl sm:p-8"
          >
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-[#FFE4EE] bg-[#FFF5F8] md:col-span-6">
                <Image
                  src={photo}
                  alt={alt}
                  fill
                  sizes="(max-width: 768px) 90vw, 400px"
                  className="object-cover object-[50%_20%]"
                />
              </div>

              <div className="text-center md:col-span-6 md:text-left">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE4EE] px-3.5 py-1 text-xs font-bold tracking-wider text-[#D6336C] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Gift Unwrapped!
                </span>

                <h3 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-[#2D232E]">
                  {revealedTitle}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#5C4E5E]">
                  {revealedMessage}
                </p>

                <button
                  type="button"
                  onClick={onContinue}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_-6px_rgba(255,107,157,0.55)] transition hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
                >
                  <span>{continueLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
