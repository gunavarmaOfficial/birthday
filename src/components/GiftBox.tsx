"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { GiftSurpriseItem } from "@/config/birthday";

interface GiftBoxProps {
  item: GiftSurpriseItem;
  isOpen: boolean;
  onOpen: () => void;
  index: number;
}

export function GiftBox({ item, isOpen, onOpen, index }: GiftBoxProps) {
  const sizeClass =
    item.size === "lg"
      ? "h-32 w-32"
      : item.size === "sm"
      ? "h-24 w-24"
      : "h-28 w-28";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="flex h-full flex-col"
    >
      {!isOpen ? (
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ y: -8, scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Open ${item.title}: ${item.subtitle}`}
          className="group flex h-full cursor-pointer flex-col items-center justify-between rounded-[2rem] border-3 border-white bg-white/85 p-6 text-center shadow-[0_18px_38px_-14px_rgba(45,35,46,0.18)] backdrop-blur-md focus-visible:outline-2 focus-visible:outline-[#FF6B9D]"
        >
          <span className="rounded-full bg-[#FFF0F6] px-3 py-1 text-[11px] font-bold tracking-wider text-[#D6336C] uppercase">
            {item.subtitle}
          </span>

          {/* Gift Box Illustration */}
          <div className={`relative my-4 ${sizeClass}`}>
            {/* Lid */}
            <div
              className="relative z-10 mx-auto h-7 w-[108%] -ml-[4%] rounded-xl border-2 border-white shadow-sm transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-3"
              style={{ backgroundColor: item.boxColor }}
            >
              <div
                className="mx-auto h-full w-4"
                style={{ backgroundColor: item.ribbonColor }}
              />
            </div>
            {/* Base */}
            <div
              className="relative mx-auto -mt-1 h-[76%] w-full overflow-hidden rounded-b-2xl border-2 border-t-0 border-white shadow-md"
              style={{ backgroundColor: item.boxColor }}
            >
              <div
                className="mx-auto h-full w-4"
                style={{ backgroundColor: item.ribbonColor }}
              />
              <div
                className="absolute inset-x-0 top-1/2 h-3.5 -translate-y-1/2"
                style={{ backgroundColor: item.ribbonColor }}
              />
            </div>
          </div>

          <div>
            <h3 className="font-[var(--font-display)] text-lg font-bold text-[#2D232E]">
              {item.title}
            </h3>
            <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#8B5CF6]">
              <Sparkles className="h-3 w-3" />
              Tap to unwrap
            </span>
          </div>
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="flex h-full flex-col justify-between rounded-[2rem] border-3 border-white bg-white p-4 text-center shadow-[0_22px_45px_-14px_rgba(184,146,255,0.4)]"
        >
          {item.photo && (
            <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#FFF5F8]">
              <Image
                src={item.photo}
                alt={item.revealTitle}
                fill
                sizes="(max-width: 640px) 85vw, 240px"
                className="object-cover object-[50%_20%]"
              />
            </div>
          )}

          {item.collectionPhotos && (
            <div className="mb-3 grid grid-cols-3 gap-1.5">
              {item.collectionPhotos.map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded-xl bg-[#FFF5F8]"
                >
                  <Image
                    src={src}
                    alt={`${item.revealTitle} ${i + 1}`}
                    fill
                    sizes="90px"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="my-auto px-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE4EE] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#D6336C] uppercase">
              <Sparkles className="h-3 w-3" />
              Unwrapped
            </span>
            <h3 className="mt-2 font-[var(--font-display)] text-lg font-bold text-[#2D232E]">
              {item.revealTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C4E5E]">
              {item.revealText}
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
