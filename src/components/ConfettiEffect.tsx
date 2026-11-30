"use client";

import confetti from "canvas-confetti";
import { ConfettiBackground } from "./ConfettiBackground";

const PARTY_PALETTE = [
  "#FF8FAB",
  "#B892FF",
  "#7EC8E3",
  "#FFA07A",
  "#FFE066",
  "#98F5E1",
];

export function burstConfetti() {
  if (typeof window === "undefined") return;

  confetti({
    particleCount: 70,
    angle: 60,
    spread: 70,
    origin: { x: 0.15, y: 0.7 },
    colors: PARTY_PALETTE,
    ticks: 240,
    gravity: 0.85,
  });

  confetti({
    particleCount: 70,
    angle: 120,
    spread: 70,
    origin: { x: 0.85, y: 0.7 },
    colors: PARTY_PALETTE,
    ticks: 240,
    gravity: 0.85,
  });
}

export function popConfettiAt(xRatio: number, yRatio: number, color?: string) {
  if (typeof window === "undefined") return;

  confetti({
    particleCount: 36,
    spread: 65,
    startVelocity: 24,
    origin: { x: xRatio, y: yRatio },
    colors: color ? [color, ...PARTY_PALETTE.slice(0, 3)] : PARTY_PALETTE,
    ticks: 160,
  });
}

export function cakeConfetti() {
  if (typeof window === "undefined") return;

  confetti({
    particleCount: 110,
    spread: 105,
    origin: { x: 0.5, y: 0.55 },
    colors: PARTY_PALETTE,
    ticks: 260,
    gravity: 0.75,
    scalar: 1.05,
  });
}

export function finaleFireworks() {
  if (typeof window === "undefined") return;

  const end = Date.now() + 1800;
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 60,
      origin: { x: 0.06, y: 0.65 },
      colors: PARTY_PALETTE,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 60,
      origin: { x: 0.94, y: 0.65 },
      colors: PARTY_PALETTE,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();
}

export function ConfettiEffect() {
  return <ConfettiBackground />;
}
