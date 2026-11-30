"use client";

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sharedCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.08
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export function playGiftOpenSfx(enabled: boolean) {
  if (!enabled) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    playTone(freq, i * 0.07, 0.32, "triangle", 0.085);
  });
}

export function playBalloonPopSfx(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(95, now + 0.08);

  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

export function playCardFlipSfx(enabled: boolean) {
  if (!enabled) return;
  playTone(587.33, 0, 0.14, "sine", 0.06);
  playTone(880, 0.05, 0.2, "sine", 0.06);
}

export function playCakeCutSfx(enabled: boolean) {
  if (!enabled) return;
  [659.25, 783.99, 987.77, 1318.51].forEach((freq, i) => {
    playTone(freq, i * 0.08, 0.38, "triangle", 0.08);
  });
}

export function playFinaleFanfareSfx(enabled: boolean) {
  if (!enabled) return;
  [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((freq, i) => {
    playTone(freq, i * 0.09, 0.5, "triangle", 0.085);
  });
}
