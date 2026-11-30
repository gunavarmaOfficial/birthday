"use client";

import { motion } from "framer-motion";

interface BirthdayCakeProps {
  personName: string;
  litCandles: boolean[];
  isCut?: boolean;
  compact?: boolean;
}

const CANDLE_COLORS = ["#FF8FAB", "#B892FF", "#7EC8E3", "#FFE066", "#FFA07A"];

export function BirthdayCake({
  personName,
  litCandles,
  isCut = false,
  compact = false,
}: BirthdayCakeProps) {
  const anyLit = litCandles.some(Boolean);

  return (
    <div
      className={`relative flex flex-col items-center select-none ${
        compact ? "scale-75 sm:scale-85" : ""
      }`}
    >
      {/* Warm Candlelight Aura */}
      <div
        className={`pointer-events-none absolute -top-6 h-52 w-72 rounded-full blur-3xl transition-opacity duration-500 ${
          anyLit ? "bg-[#FFE066]/45 opacity-100" : "bg-[#FFD6E8]/30 opacity-50"
        }`}
        aria-hidden="true"
      />

      {/* Personalized Topper */}
      <div className="relative z-20 mb-1 rounded-full border-2 border-[#FFE066] bg-white/95 px-4 py-0.5 text-xs font-bold tracking-wide text-[#D6336C] shadow-xs">
        {personName}
      </div>

      {/* Candles Row */}
      <div className="relative z-20 -mb-2 flex items-end justify-center gap-3.5 sm:gap-5">
        {litCandles.map((isLit, idx) => (
          <div key={idx} className="relative flex flex-col items-center">
            <div className="relative flex h-8 w-5 items-end justify-center">
              {isLit && (
                <>
                  <div className="absolute bottom-0.5 h-6 w-6 rounded-full bg-[#FFE066]/65 blur-sm" />
                  <svg viewBox="0 0 24 36" className="animate-flame relative h-7 w-4">
                    <path
                      d="M12 2C12 2 21 13.5 21 22.5C21 28.5 17 34 12 34C7 34 3 28.5 3 22.5C3 13.5 12 2 12 2Z"
                      fill="#FF9F1C"
                    />
                    <path
                      d="M12 12C12 12 16.5 18.5 16.5 24C16.5 27.5 14.5 30.5 12 30.5C9.5 30.5 7.5 27.5 7.5 24C7.5 18.5 12 12 12 12Z"
                      fill="#FFF7AE"
                    />
                  </svg>
                </>
              )}
            </div>
            <div className="h-1.5 w-[2px] bg-[#5C4E5E]" />
            <div
              className="h-10 w-3 rounded-t-sm border border-white/60 shadow-xs sm:h-12 sm:w-3.5"
              style={{ backgroundColor: CANDLE_COLORS[idx % CANDLE_COLORS.length] }}
            />
          </div>
        ))}
      </div>

      {/* 3-Layer Cake Assembly (Splits cleanly when isCut is true!) */}
      <div className="relative flex items-end justify-center">
        {/* Left Main Cake Piece */}
        <motion.div
          animate={isCut ? { x: -12 } : { x: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 18 }}
          className="relative z-10 flex flex-col items-center"
        >
          {/* Strawberries & Cherries on Top */}
          <div className="-mb-2 flex items-center gap-4 z-20">
            <span className="h-3.5 w-3.5 rounded-full bg-[#FF4D6D] shadow-xs ring-2 ring-white" />
            <span className="h-4 w-3.5 rounded-b-full rounded-t-md bg-[#E63946] shadow-xs ring-2 ring-white" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#FF4D6D] shadow-xs ring-2 ring-white" />
          </div>

          {/* Layer 1 (Top) */}
          <div className="relative h-11 w-36 overflow-hidden rounded-t-2xl border-2 border-white bg-gradient-to-b from-[#FFF0F6] to-[#FFB3CC] shadow-sm sm:w-44">
            <div className="flex justify-around">
              {[0, 1, 2, 3].map((d) => (
                <div key={d} className="h-3.5 w-5 rounded-b-full bg-white" />
              ))}
            </div>
            <div className="mt-2 flex justify-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFE066]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#7EC8E3]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#B892FF]" />
            </div>
          </div>

          {/* Layer 2 (Middle) */}
          <div className="relative h-12 w-48 overflow-hidden rounded-t-xl border-2 border-white bg-gradient-to-b from-[#FFE0EC] to-[#FF8FAB] shadow-sm sm:w-56">
            <div className="flex justify-around">
              {[0, 1, 2, 3, 4].map((d) => (
                <div key={d} className="h-4 w-5 rounded-b-full bg-white" />
              ))}
            </div>
            <div className="mt-2 flex justify-center gap-4">
              <span className="h-2 w-2 rounded-full bg-white/90" />
              <span className="h-2 w-2 rounded-full bg-[#FFE066]" />
              <span className="h-2 w-2 rounded-full bg-[#7EC8E3]" />
              <span className="h-2 w-2 rounded-full bg-white/90" />
            </div>
          </div>

          {/* Layer 3 (Bottom) */}
          <div className="relative h-14 w-60 overflow-hidden rounded-t-xl rounded-b-lg border-2 border-white bg-gradient-to-b from-[#FFFDF7] to-[#FFE4EE] shadow-md sm:w-72">
            <div className="flex justify-around">
              {[0, 1, 2, 3, 4, 5].map((d) => (
                <div key={d} className="h-4 w-6 rounded-b-full bg-[#FFB3CC]" />
              ))}
            </div>
            {/* Decorative Cream Scallops */}
            <div className="absolute inset-x-0 bottom-0 flex justify-around">
              {[0, 1, 2, 3, 4, 5, 6].map((c) => (
                <div key={c} className="h-2.5 w-6 rounded-t-full bg-white" />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Cut Strawberry & Cream Slice Moving Outward */}
        {isCut && (
          <motion.div
            initial={{ x: -30, opacity: 0, rotate: 0 }}
            animate={{ x: 24, opacity: 1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 160, damping: 16 }}
            className="relative z-20 -ml-10 flex flex-col items-start"
          >
            {/* Cross-Section Showing Strawberry & Cream Layers */}
            <div className="w-16 overflow-hidden rounded-r-xl border-2 border-white bg-[#FFF5F8] shadow-xl sm:w-20">
              {/* Top Frosting */}
              <div className="h-3 w-full bg-[#FF8FAB]" />
              {/* Sponge + Strawberry Jam + Cream */}
              <div className="h-4 w-full bg-[#FFE6B3]" />
              <div className="h-2.5 w-full bg-[#FF4D6D]" />
              <div className="h-4 w-full bg-white" />
              <div className="h-4 w-full bg-[#FFE6B3]" />
              <div className="h-2.5 w-full bg-[#FF4D6D]" />
              <div className="h-4 w-full bg-white" />
            </div>
            {/* Crumbs */}
            <div className="mt-1 flex gap-1.5 pl-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF8FAB]" />
              <span className="h-1 w-1 rounded-full bg-[#FFE066]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#E63946]" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Golden Cake Stand */}
      <div className="h-3.5 w-72 rounded-full bg-gradient-to-r from-[#FFE066] via-[#FFF3B0] to-[#FFE066] shadow-md sm:w-84" />
      <div className="h-4 w-16 bg-gradient-to-b from-[#F7B801] to-[#E59800]" />
      <div className="h-2.5 w-32 rounded-full bg-[#F7B801]" />
    </div>
  );
}
