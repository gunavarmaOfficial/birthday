"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Star, Sparkles } from "lucide-react";
import type { PhotoMemory } from "@/config/birthday";

interface PolaroidCardProps {
  photo: PhotoMemory;
  index: number;
  onClick: () => void;
}

export function PolaroidCard({ photo, index, onClick }: PolaroidCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ ["--base-rot" as string]: `${photo.rotation}deg` }}
      className="animate-sway"
    >
      <button
        type="button"
        onClick={onClick}
        className="group relative block w-full cursor-pointer rounded-2xl border-2 border-white p-3 pb-5 text-left shadow-[0_16px_38px_-14px_rgba(45,35,46,0.22)] transition-all duration-300 hover:z-20 hover:scale-105 hover:rotate-0 hover:shadow-[0_24px_50px_-14px_rgba(255,107,157,0.38)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B9D]"
        style={{ backgroundColor: photo.frameColor }}
      >
        {/* Washi Tape Accent */}
        <div
          className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2 rounded-xs bg-white/75 shadow-xs backdrop-blur-xs"
          aria-hidden="true"
        />

        {/* Sticker Badge */}
        <div
          className="absolute -top-2 -right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white shadow-sm"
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
          {photo.sticker === "balloon" && <span className="text-sm">🎈</span>}
        </div>

        {/* Photo */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 85vw, (max-width: 1024px) 42vw, 28vw"
            className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Handwritten Caption */}
        <div className="mt-3 px-1">
          <p className="font-handwritten text-xl leading-snug text-[#2D232E]">
            {photo.caption}
          </p>
          <p className="mt-1 text-[11px] font-semibold tracking-wider text-[#6E5C70] uppercase">
            {photo.date} {photo.location ? `· ${photo.location}` : ""}
          </p>
        </div>
      </button>
    </motion.div>
  );
}
