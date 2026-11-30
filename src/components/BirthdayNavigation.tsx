"use client";

import { Home, ChevronLeft, ChevronRight } from "lucide-react";

interface BirthdayNavigationProps {
  currentScreen: number;
  totalScreens: number;
  screenLabels: string[];
  onPrev: () => void;
  onNext: () => void;
  onHome: () => void;
  onSelectScreen: (index: number) => void;
}

export function BirthdayNavigation({
  currentScreen,
  totalScreens,
  screenLabels,
  onPrev,
  onNext,
  onHome,
  onSelectScreen,
}: BirthdayNavigationProps) {
  const isFirst = currentScreen === 0;
  const isLast = currentScreen === totalScreens - 1;

  return (
    <nav
      aria-label="Birthday celebration navigation"
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border-2 border-white/90 bg-white/85 px-3 py-2 shadow-[0_14px_36px_-10px_rgba(184,146,255,0.45)] backdrop-blur-xl sm:gap-3 sm:px-4"
    >
      {/* Home Button */}
      <button
        type="button"
        onClick={onHome}
        aria-label="Go to Welcome Party screen"
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFE4EE] text-[#D6336C] transition hover:scale-105 hover:bg-[#FFD1E3]"
      >
        <Home className="h-4 w-4" />
      </button>

      {/* Back Button */}
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous screen"
        className="flex h-9 cursor-pointer items-center gap-1 rounded-full bg-[#F3EDFF] px-3 text-xs font-bold text-[#6B4E9B] transition hover:bg-[#E6DAFF] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Back</span>
      </button>

      {/* Party Progress Dots */}
      <div className="flex items-center gap-1.5 px-1" role="tablist" aria-label="Party screens">
        {screenLabels.map((label, idx) => {
          const active = idx === currentScreen;
          return (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Screen ${idx + 1}: ${label}`}
              title={label}
              onClick={() => onSelectScreen(idx)}
              className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                active
                  ? "w-7 bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#7EC8E3]"
                  : "w-2.5 bg-[#D9CEDB] hover:bg-[#B892FF]/70"
              }`}
            />
          );
        })}
      </div>

      {/* Next Button */}
      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label="Next screen"
        className="flex h-9 cursor-pointer items-center gap-1 rounded-full bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-3 text-xs font-bold text-white shadow-xs transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
