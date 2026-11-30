"use client";

import { Home, ChevronLeft, ChevronRight } from "lucide-react";

interface BirthdayScreenNavigationProps {
  currentScreen: number;
  totalScreens: number;
  screenLabels: string[];
  onPrev: () => void;
  onNext: () => void;
  onHome: () => void;
  onSelectScreen: (index: number) => void;
}

export function BirthdayScreenNavigation({
  currentScreen,
  totalScreens,
  screenLabels,
  onPrev,
  onNext,
  onHome,
  onSelectScreen,
}: BirthdayScreenNavigationProps) {
  const isFirst = currentScreen === 0;
  const isLast = currentScreen === totalScreens - 1;

  return (
    <nav
      aria-label="Birthday story navigation"
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full border-2 border-white/90 bg-white/88 px-2.5 py-2 shadow-[0_14px_36px_-10px_rgba(184,146,255,0.5)] backdrop-blur-xl sm:gap-2.5 sm:px-4"
    >
      <button
        type="button"
        onClick={onHome}
        aria-label="Go to Welcome Party"
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#FFE4EE] text-[#D6336C] transition hover:scale-105 hover:bg-[#FFD1E3] sm:h-9 sm:w-9"
      >
        <Home className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous screen"
        className="flex h-8 cursor-pointer items-center gap-1 rounded-full bg-[#F3EDFF] px-2.5 text-xs font-bold text-[#6B4E9B] transition hover:bg-[#E6DAFF] disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:px-3"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Back</span>
      </button>

      <div
        className="flex items-center gap-1 px-1 sm:gap-1.5"
        role="tablist"
        aria-label="Birthday screens"
      >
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
                  ? "w-6 bg-gradient-to-r from-[#FF6B9D] via-[#B892FF] to-[#7EC8E3] sm:w-7"
                  : "w-2 bg-[#D9CEDB] hover:bg-[#B892FF]/70 sm:w-2.5"
              }`}
            />
          );
        })}
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label="Next screen"
        className="flex h-8 cursor-pointer items-center gap-1 rounded-full bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] px-2.5 text-xs font-bold text-white shadow-xs transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:px-3"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
