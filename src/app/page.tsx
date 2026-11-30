"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BirthdayBanner } from "@/components/BirthdayBanner";
import { FloatingBalloons } from "@/components/FloatingBalloons";
import { ConfettiBackground } from "@/components/ConfettiBackground";
import { BirthdayNavigation } from "@/components/BirthdayNavigation";
import {
  ScreenTransition,
  type TransitionStyle,
} from "@/components/ScreenTransition";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Screen1Welcome } from "@/components/screens/Screen1Welcome";
import { Screen2Gift } from "@/components/screens/Screen2Gift";
import { Screen3Scrapbook } from "@/components/screens/Screen3Scrapbook";
import { Screen4Messages } from "@/components/screens/Screen4Messages";
import { Screen5Cake } from "@/components/screens/Screen5Cake";
import { Screen6SurpriseBoxes } from "@/components/screens/Screen6SurpriseBoxes";
import { Screen7Finale } from "@/components/screens/Screen7Finale";

const SCREEN_LABELS = [
  "Welcome Party",
  "Birthday Gift",
  "Photo Scrapbook",
  "Birthday Messages",
  "Birthday Cake",
  "Surprise Boxes",
  "Grand Finale",
];

const SCREEN_TRANSITIONS: TransitionStyle[] = [
  "zoom",
  "pop",
  "slide",
  "curtain",
  "zoom",
  "pop",
  "curtain",
];

const SCREEN_BACKDROPS = [
  "radial-gradient(circle at 18% 20%, rgba(255, 214, 232, 0.78) 0%, transparent 50%), radial-gradient(circle at 82% 24%, rgba(214, 238, 255, 0.78) 0%, transparent 50%), radial-gradient(circle at 50% 85%, rgba(255, 230, 153, 0.45) 0%, transparent 55%)",
  "radial-gradient(circle at 22% 22%, rgba(232, 213, 255, 0.8) 0%, transparent 52%), radial-gradient(circle at 80% 75%, rgba(255, 224, 204, 0.72) 0%, transparent 52%)",
  "radial-gradient(circle at 15% 25%, rgba(255, 230, 153, 0.45) 0%, transparent 50%), radial-gradient(circle at 85% 20%, rgba(255, 214, 232, 0.65) 0%, transparent 50%), radial-gradient(circle at 50% 85%, rgba(214, 238, 255, 0.6) 0%, transparent 55%)",
  "radial-gradient(circle at 20% 20%, rgba(214, 238, 255, 0.75) 0%, transparent 50%), radial-gradient(circle at 82% 30%, rgba(232, 213, 255, 0.7) 0%, transparent 52%)",
  "radial-gradient(circle at 50% 35%, rgba(255, 230, 153, 0.55) 0%, transparent 55%), radial-gradient(circle at 15% 80%, rgba(255, 214, 232, 0.65) 0%, transparent 50%)",
  "radial-gradient(circle at 20% 25%, rgba(255, 224, 204, 0.75) 0%, transparent 50%), radial-gradient(circle at 80% 25%, rgba(214, 238, 255, 0.75) 0%, transparent 50%)",
  "radial-gradient(circle at 20% 20%, rgba(255, 214, 232, 0.85) 0%, transparent 50%), radial-gradient(circle at 82% 25%, rgba(232, 213, 255, 0.8) 0%, transparent 50%), radial-gradient(circle at 50% 80%, rgba(255, 230, 153, 0.65) 0%, transparent 55%)",
];

export default function BirthdayPartyExperience() {
  const [screenIndex, setScreenIndex] = useState(0);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  const goToScreen = (idx: number) => {
    const clamped = Math.max(0, Math.min(SCREEN_LABELS.length - 1, idx));
    setScreenIndex(clamped);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#FFFDF7]">
      {/* Per-Screen Pastel Backdrop */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{ background: SCREEN_BACKDROPS[screenIndex] }}
        aria-hidden="true"
      />

      {/* Persistent Lightweight Party Decorations */}
      <BirthdayBanner />
      <FloatingBalloons density={screenIndex === 0 || screenIndex === 6 ? "party" : "normal"} />
      <ConfettiBackground />

      {/* Top-Right Music & Sound Effects */}
      <MusicPlayer
        sfxEnabled={sfxEnabled}
        onToggleSfx={() => setSfxEnabled((prev) => !prev)}
      />

      {/* Active Full-Screen Experience */}
      <main className="relative z-10 min-h-screen w-full">
        <AnimatePresence mode="wait">
          <ScreenTransition
            key={screenIndex}
            screenKey={screenIndex}
            variant={SCREEN_TRANSITIONS[screenIndex]}
          >
            {screenIndex === 0 && (
              <Screen1Welcome
                onCelebrate={() => goToScreen(1)}
                sfxEnabled={sfxEnabled}
              />
            )}
            {screenIndex === 1 && (
              <Screen2Gift
                onContinue={() => goToScreen(2)}
                sfxEnabled={sfxEnabled}
              />
            )}
            {screenIndex === 2 && (
              <Screen3Scrapbook onContinue={() => goToScreen(3)} />
            )}
            {screenIndex === 3 && (
              <Screen4Messages
                onContinue={() => goToScreen(4)}
                sfxEnabled={sfxEnabled}
              />
            )}
            {screenIndex === 4 && (
              <Screen5Cake
                onContinue={() => goToScreen(5)}
                sfxEnabled={sfxEnabled}
              />
            )}
            {screenIndex === 5 && (
              <Screen6SurpriseBoxes
                onContinue={() => goToScreen(6)}
                sfxEnabled={sfxEnabled}
              />
            )}
            {screenIndex === 6 && (
              <Screen7Finale
                onCelebrateAgain={() => goToScreen(0)}
                onBackToMemories={() => goToScreen(2)}
                sfxEnabled={sfxEnabled}
              />
            )}
          </ScreenTransition>
        </AnimatePresence>
      </main>

      {/* Bottom Floating Party Navigation */}
      <BirthdayNavigation
        currentScreen={screenIndex}
        totalScreens={SCREEN_LABELS.length}
        screenLabels={SCREEN_LABELS}
        onPrev={() => goToScreen(screenIndex - 1)}
        onNext={() => goToScreen(screenIndex + 1)}
        onHome={() => goToScreen(0)}
        onSelectScreen={goToScreen}
      />
    </div>
  );
}
