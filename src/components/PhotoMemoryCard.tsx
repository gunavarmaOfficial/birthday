"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Star, Sparkles } from "lucide-react";
import type { PhotoMemory } from "@/config/birthday";

interface PhotoMemoryCardProps {
  photo: PhotoMemory;
  index: number;
  onClick: () => void;
}

export function PhotoMemoryCard({
  photo,
  index,
  onClick,
}: PhotoMemoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.04, 0.4),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ ["--base-rot" as string]: `${photo.rotation}deg` }}
      className="animate-sway relative pt-4"
    >
      {/* Hanging String & Clothespin */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-5 w-[2px] -translate-x-1/2 bg-[#C8B6CB]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-2 left-1/2 h-3.5 w-2.5 -translate-x-1/2 rounded-xs bg-[#F7B801] shadow-xs"
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onClick}
        className="group relative block w-full cursor-pointer rounded-2xl border-2 border-white p-3 pb-4 text-left shadow-[0_14px_34px_-12px_rgba(45,35,46,0.22)] transition-all duration-300 hover:z-20 hover:scale-105 hover:rotate-0 hover:shadow-[0_22px_45px_-12px_rgba(255,107,157,0.4)] focus-visible:outline-2 focus-visible:outline-[#FF6B9D]"
        style={{ backgroundColor: photo.frameColor }}
      >
        {/* Custom SVG Sticker Badge (no raw emoji!) */}
        <div
          className="absolute -top-2.5 -right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white shadow-sm"
          aria-hidden="true"
        >
          {photo.sticker === "heart" && (
            <Heart className="h-4 w-4 fill-[#FF6B9D] text-[#FF6B9D]" />
          )}
          {photo.sticker === "star" && (
            <Star className="h-4 w-4 fill-[#F7B801] text-[#F7B801]" />
          )}
          {photo.sticker === "sparkle" && (
            <Sparkles className="h-4 w-4 text-[#B892FF]" />
          )}
          {photo.sticker === "flower" && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF8FAB">
              <circle cx="12" cy="6" r="4" />
              <circle cx="18" cy="12" r="4" />
              <circle cx="12" cy="18" r="4" />
              <circle cx="6" cy="12" r="4" />
              <circle cx="12" cy="12" r="3" fill="#FFE066" />
            </svg>
          )}
          {photo.sticker === "teddy" && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#C98A52">
              <circle cx="7" cy="7" r="3.5" />
              <circle cx="17" cy="7" r="3.5" />
              <circle cx="12" cy="13" r="6.5" />
              <circle cx="12" cy="14" r="2.5" fill="#FFF7EB" />
            </svg>
          )}
          {photo.sticker === "puppy" && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#E0B489">
              <ellipse cx="6" cy="12" rx="3" ry="5" />
              <ellipse cx="18" cy="12" rx="3" ry="5" />
              <circle cx="12" cy="12" r="6" fill="#F5C27D" />
              <circle cx="12" cy="13" r="1.5" fill="#2D232E" />
            </svg>
          )}
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 42vw, 25vw"
            className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="mt-2.5 px-1">
          <p className="font-handwritten text-xl leading-snug text-[#2D232E]">
            {photo.caption}
          </p>
          <p className="mt-0.5 text-[10px] font-bold tracking-wider text-[#6E5C70] uppercase">
            {photo.date}
          </p>
        </div>
      </button>
    </motion.div>
  );
}
