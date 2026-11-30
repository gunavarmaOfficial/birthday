"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowRight, Camera } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";
import { PolaroidCard } from "@/components/PolaroidCard";

interface Screen3ScrapbookProps {
  onContinue: () => void;
}

export function Screen3Scrapbook({ onContinue }: Screen3ScrapbookProps) {
  const { scrapbook } = birthdayConfig;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const photos = scrapbook.photos;

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-white bg-white/85 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#D6336C] uppercase shadow-xs">
          <Camera className="h-3.5 w-3.5" />
          {scrapbook.badge}
        </span>
        <h2 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-[#2D232E] sm:text-5xl">
          {scrapbook.heading}
        </h2>
        <p className="mt-2 text-sm font-medium text-[#5C4E5E] sm:text-base">
          {scrapbook.subtitle}
        </p>
      </div>

      {/* Scrapbook Polaroid Grid */}
      <div className="grid w-full grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, index) => (
          <PolaroidCard
            key={photo.id}
            photo={photo}
            index={index}
            onClick={() => setSelectedIndex(index)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-10 inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-8 py-3.5 text-base font-bold text-white shadow-[0_12px_28px_-8px_rgba(255,107,157,0.55)] transition hover:-translate-y-0.5 hover:brightness-105"
      >
        <span>{scrapbook.continueLabel}</span>
        <ArrowRight className="h-4 w-4" />
      </button>

      {/* Fullscreen Photo Modal */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label="Scrapbook photo viewer"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D232E]/85 p-4 backdrop-blur-lg sm:p-8"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close photo"
              className="absolute top-5 right-5 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-3xl border-4 border-white bg-white p-4 shadow-2xl sm:p-6"
            >
              <div className="relative h-[55vh] w-full overflow-hidden rounded-2xl bg-[#FFF5F8]">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex flex-col justify-between gap-2 px-2 sm:flex-row sm:items-center">
                <div>
                  <p className="font-handwritten text-2xl text-[#2D232E]">
                    {activePhoto.caption}
                  </p>
                  <p className="text-xs font-semibold tracking-wider text-[#8A798D] uppercase">
                    {activePhoto.date}{" "}
                    {activePhoto.location ? `· ${activePhoto.location}` : ""}
                  </p>
                </div>
                <span className="text-xs font-bold text-[#B892FF]">
                  {selectedIndex + 1} / {photos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
