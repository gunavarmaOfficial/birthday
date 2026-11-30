"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { BirthdayBanner } from "@/components/BirthdayBanner";
import { FloatingBalloons } from "@/components/FloatingBalloons";
import { ConfettiEffect } from "@/components/ConfettiEffect";
import { BirthdayScreenNavigation } from "@/components/BirthdayScreenNavigation";
import {
  ScreenTransition,
  type TransitionStyle,
} from "@/components/ScreenTransition";
import { MusicPlayer } from "@/components/MusicPlayer";
import { Screen1Welcome } from "@/components/screens/Screen1Welcome";
import { Screen2Gifts } from "@/components/screens/Screen2Gifts";
import { Screen3Teddy } from "@/components/screens/Screen3Teddy";
import { Screen4Puppies } from "@/components/screens/Screen4Puppies";
import { Screen5Balloons } from "@/components/screens/Screen5Balloons";
import { Screen6Letter } from "@/components/screens/Screen6Letter";
import { Screen7CakeCutting } from "@/components/screens/Screen7CakeCutting";
import { Screen8Memories } from "@/components/screens/Screen8Memories";
import { Screen9Finale } from "@/components/screens/Screen9Finale";

const SCREEN_LABELS = [
  "Welcome Party",
  "Gift Surprise",
  "Teddy Bear",
  "Puppy Surprise",
  "Pop Balloons",
  "Birthday Letter",
  "Cake Cutting",
  "Photo Memories",
  "Grand Finale",
];

const SCREEN_TRANSITIONS: TransitionStyle[] = [
  "zoom",
  "pop",
  "slide",
  "curtain",
  "zoom",
  "pop",
  "slide",
  "curtain",
  "zoom",
];

const SCREEN_BACKDROPS = [
  "radial-gradient(circle at 18% 20%, rgba(255, 214, 232, 0.8) 0%, transparent 50%), radial-gradient(circle at 82% 24%, rgba(214, 238, 255, 0.8) 0%, transparent 50%), radial-gradient(circle at 50% 85%, rgba(255, 230, 153, 0.5) 0%, transparent 55%)",
  "radial-gradient(circle at 22% 22%, rgba(232, 213, 255, 0.8) 0%, transparent 52%), radial-gradient(circle at 80% 75%, rgba(255, 224, 204, 0.72) 0%, transparent 52%)",
  "radial-gradient(circle at 25% 25%, rgba(255, 214, 232, 0.75) 0%, transparent 50%), radial-gradient(circle at 80% 75%, rgba(255, 230, 153, 0.45) 0%, transparent 55%)",
  "radial-gradient(circle at 20% 25%, rgba(214, 238, 255, 0.8) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(232, 213, 255, 0.7) 0%, transparent 55%)",
  "radial-gradient(circle at 18% 20%, rgba(255, 230, 153, 0.55) 0%, transparent 50%), radial-gradient(circle at 82% 25%, rgba(255, 214, 232, 0.7) 0%, transparent 50%)",
  "radial-gradient(circle at 50% 25%, rgba(255, 224, 204, 0.75) 0%, transparent 55%), radial-gradient(circle at 20% 80%, rgba(255, 214, 232, 0.65) 0%, transparent 50%)",
  "radial-gradient(circle at 50% 35%, rgba(255, 230, 153, 0.55) 0%, transparent 55%), radial-gradient(circle at 15% 80%, rgba(255, 214, 232, 0.65) 0%, transparent 50%)",
  "radial-gradient(circle at 15% 25%, rgba(255, 230, 153, 0.45) 0%, transparent 50%), radial-gradient(circle at 85% 20%, rgba(255, 214, 232, 0.65) 0%, transparent 50%), radial-gradient(circle at 50% 85%, rgba(214, 238, 255, 0.6) 0%, transparent 55%)",
  "radial-gradient(circle at 20% 20%, rgba(255, 214, 232, 0.85) 0%, transparent 50%), radial-gradient(circle at 82% 25%, rgba(232, 213, 255, 0.8) 0%, transparent 50%), radial-gradient(circle at 50% 80%, rgba(255, 230, 153, 0.65) 0%, transparent 55%)",
];

export default function BirthdayStoryPage() {
  const [screenIndex, setScreenIndex] = useState(0);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  // Preserved interactive discovery state across back/next navigation
  const [openedGiftIds, setOpenedGiftIds] = useState<string[]>([]);
  const [poppedBalloonIds, setPoppedBalloonIds] = useState<string[]>([]);
  const [letterOpen, setLetterOpen] = useState(false);
  const [cakeLit, setCakeLit] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);

  const goToScreen = (idx: number) => {
    const clamped = Math.max(0, Math.min(SCREEN_LABELS.length - 1, idx));
    setScreenIndex(clamped);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleReplayAll = () => {
    setOpenedGiftIds([]);
    setPoppedBalloonIds([]);
    setLetterOpen(false);
    setCakeLit(false);
    setCakeCut(false);
    goToScreen(0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-hidden bg-[#FFFDF7]">
        <div
          className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
          style={{ background: SCREEN_BACKDROPS[screenIndex] }}
          aria-hidden="true"
        />

        <BirthdayBanner />
        <FloatingBalloons
          density={screenIndex === 0 || screenIndex === 8 ? "party" : "normal"}
        />
        <ConfettiEffect />

        <MusicPlayer
          sfxEnabled={sfxEnabled}
          onToggleSfx={() => setSfxEnabled((prev) => !prev)}
        />

        <main className="relative z-10 min-h-screen w-full">
          <AnimatePresence mode="wait">
            <ScreenTransition
              key={screenIndex}
              screenKey={screenIndex}
              variant={SCREEN_TRANSITIONS[screenIndex]}
            >
              {screenIndex === 0 && (
                <Screen1Welcome
                  onStart={() => goToScreen(1)}
                  sfxEnabled={sfxEnabled}
                />
              )}
              {screenIndex === 1 && (
                <Screen2Gifts
                  openedIds={openedGiftIds}
                  onOpenGift={(id) =>
                    setOpenedGiftIds((prev) =>
                      prev.includes(id) ? prev : [...prev, id]
                    )
                  }
                  onContinue={() => goToScreen(2)}
                  sfxEnabled={sfxEnabled}
                />
              )}
              {screenIndex === 2 && (
                <Screen3Teddy
                  onContinue={() => goToScreen(3)}
                  sfxEnabled={sfxEnabled}
                />
              )}
              {screenIndex === 3 && (
                <Screen4Puppies
                  onContinue={() => goToScreen(4)}
                  sfxEnabled={sfxEnabled}
                />
              )}
              {screenIndex === 4 && (
                <Screen5Balloons
                  poppedIds={poppedBalloonIds}
                  onPopBalloon={(id) =>
                    setPoppedBalloonIds((prev) =>
                      prev.includes(id) ? prev : [...prev, id]
                    )
                  }
                  onContinue={() => goToScreen(5)}
                  sfxEnabled={sfxEnabled}
                />
              )}
              {screenIndex === 5 && (
                <Screen6Letter
                  isOpen={letterOpen}
                  onSetOpen={setLetterOpen}
                  onContinue={() => goToScreen(6)}
                  sfxEnabled={sfxEnabled}
                />
              )}
              {screenIndex === 6 && (
                <Screen7CakeCutting
                  isLit={cakeLit}
                  isCut={cakeCut}
                  onLitChange={setCakeLit}
                  onCutComplete={() => setCakeCut(true)}
                  onContinue={() => goToScreen(7)}
                  sfxEnabled={sfxEnabled}
                />
              )}
              {screenIndex === 7 && (
                <Screen8Memories onContinue={() => goToScreen(8)} />
              )}
              {screenIndex === 8 && (
                <Screen9Finale
                  onCelebrateAgain={() => {}}
                  onReplayBirthday={handleReplayAll}
                  onBackToMemories={() => goToScreen(7)}
                  sfxEnabled={sfxEnabled}
                />
              )}
            </ScreenTransition>
          </AnimatePresence>
        </main>

        <BirthdayScreenNavigation
          currentScreen={screenIndex}
          totalScreens={SCREEN_LABELS.length}
          screenLabels={SCREEN_LABELS}
          onPrev={() => goToScreen(screenIndex - 1)}
          onNext={() => goToScreen(screenIndex + 1)}
          onHome={() => goToScreen(0)}
          onSelectScreen={goToScreen}
        />
      </div>
    </MotionConfig>
  );
}
