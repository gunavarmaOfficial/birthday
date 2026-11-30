"use client";

import confetti from "canvas-confetti";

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

  setTimeout(() => {
    confetti({
      particleCount: 55,
      spread: 80,
      origin: { x: 0.5, y: 0.45 },
      colors: PARTY_PALETTE,
      ticks: 220,
    });
  }, 220);
}

export function finaleFireworks() {
  if (typeof window === "undefined") return;

  const duration = 1600;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 60,
      origin: { x: 0.05, y: 0.65 },
      colors: PARTY_PALETTE,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 60,
      origin: { x: 0.95, y: 0.65 },
      colors: PARTY_PALETTE,
    });
    if (Math.random() > 0.7) {
      confetti({
        particleCount: 18,
        spread: 360,
        startVelocity: 26,
        origin: { x: 0.25 + Math.random() * 0.5, y: 0.2 + Math.random() * 0.3 },
        colors: PARTY_PALETTE,
      });
    }

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();
}
