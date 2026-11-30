"use client";

import { Wind, RotateCcw } from "lucide-react";

interface BirthdayCakeProps {
  candleCount?: number;
  litCandles: boolean[];
  onBlowSingle?: (index: number) => void;
  onBlowAll?: () => void;
  onRelight?: () => void;
  blowLabel?: string;
  relightLabel?: string;
  compact?: boolean;
}

const CANDLE_COLORS = [
  "from-[#FF8FAB] to-[#FB6F92]",
  "from-[#B892FF] to-[#9D6BFF]",
  "from-[#7EC8E3] to-[#4EA8DE]",
  "from-[#FFE066] to-[#F7B801]",
  "from-[#FFA07A] to-[#FF7B54]",
];

export function BirthdayCake({
  litCandles,
  onBlowSingle,
  onBlowAll,
  onRelight,
  blowLabel = "Blow Out Candles",
  relightLabel = "Light Candles Again",
  compact = false,
}: BirthdayCakeProps) {
  const anyLit = litCandles.some(Boolean);

  return (
    <div className="flex flex-col items-center">
      <div className={`relative flex flex-col items-center ${compact ? "scale-75 sm:scale-90" : ""}`}>
        {/* Glowing aura behind cake */}
        <div
          className={`pointer-events-none absolute -top-6 h-48 w-64 rounded-full blur-3xl transition-opacity duration-500 ${
            anyLit ? "bg-[#FFE066]/45 opacity-100" : "bg-[#FFD6E8]/30 opacity-50"
          }`}
          aria-hidden="true"
        />

        {/* Candles */}
        <div className="relative z-10 -mb-1.5 flex items-end justify-center gap-4 sm:gap-6">
          {litCandles.map((isLit, idx) => (
            <button
              key={idx}
              type="button"
              disabled={!onBlowSingle}
              onClick={() => onBlowSingle?.(idx)}
              aria-label={isLit ? `Candle ${idx + 1} lit` : `Candle ${idx + 1} out`}
              className={`group relative flex flex-col items-center ${
                onBlowSingle ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <div className="relative flex h-9 w-5 items-end justify-center">
                {isLit ? (
                  <>
                    <div className="absolute bottom-1 h-7 w-7 rounded-full bg-[#FFE066]/55 blur-sm" />
                    <svg viewBox="0 0 24 36" className="animate-flame relative h-8 w-5">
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
                ) : (
                  <div className="animate-smoke mb-1 h-4 w-2 rounded-full bg-[#B8A9BC]/50 blur-[2px]" />
                )}
              </div>
              <div className="h-1.5 w-[2px] bg-[#5C4E5E]" />
              <div
                className={`h-12 w-3.5 rounded-t-md bg-gradient-to-b shadow-xs sm:h-14 sm:w-4 ${
                  CANDLE_COLORS[idx % CANDLE_COLORS.length]
                }`}
              />
            </button>
          ))}
        </div>

        {/* Top Tier */}
        <div className="relative z-10 h-14 w-44 overflow-hidden rounded-t-2xl border-2 border-white/80 bg-gradient-to-b from-[#FFE0EC] to-[#FFB3CC] shadow-sm sm:w-52">
          <div className="flex justify-around">
            {[0, 1, 2, 3, 4].map((d) => (
              <div
                key={d}
                className="w-6 rounded-b-full bg-white/95"
                style={{ height: d % 2 === 0 ? "20px" : "13px" }}
              />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-2 flex justify-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[#FFE066]" />
            <span className="h-2 w-2 rounded-full bg-[#7EC8E3]" />
            <span className="h-2 w-2 rounded-full bg-[#B892FF]" />
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="relative h-20 w-60 overflow-hidden rounded-t-2xl rounded-b-xl border-2 border-white/80 bg-gradient-to-b from-[#E8D5FF] to-[#C8ADFF] shadow-md sm:w-72">
          <div className="flex justify-around">
            {[0, 1, 2, 3, 4, 5, 6].map((d) => (
              <div
                key={d}
                className="w-6 rounded-b-full bg-[#FFFDF7]"
                style={{ height: d % 2 === 0 ? "22px" : "15px" }}
              />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-4">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF8FAB]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFE066]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7EC8E3]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF8FAB]" />
          </div>
        </div>

        {/* Cake Stand */}
        <div className="h-3.5 w-72 rounded-full bg-gradient-to-r from-[#FFE066] via-[#FFF3B0] to-[#FFE066] shadow-md sm:w-84" />
        <div className="h-4 w-16 bg-gradient-to-b from-[#F7B801] to-[#E59800]" />
        <div className="h-2.5 w-32 rounded-full bg-[#F7B801]" />
      </div>

      {/* Controls (when interactive) */}
      {!compact && onBlowAll && onRelight && (
        <div className="mt-7 flex justify-center">
          {anyLit ? (
            <button
              type="button"
              onClick={onBlowAll}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-white bg-gradient-to-r from-[#FF6B9D] via-[#FFA07A] to-[#F7B801] px-8 py-3.5 text-base font-bold text-white shadow-[0_14px_30px_-8px_rgba(255,107,157,0.6)] transition hover:-translate-y-0.5 hover:scale-105 active:translate-y-0"
            >
              <Wind className="h-5 w-5" />
              <span>{blowLabel}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onRelight}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#B892FF]/40 bg-white/90 px-6 py-3 text-sm font-bold text-[#6B4E9B] shadow-sm transition hover:bg-white"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{relightLabel}</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
