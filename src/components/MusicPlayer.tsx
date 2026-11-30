"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Pause, Music, Volume2, VolumeX } from "lucide-react";
import { birthdayConfig } from "@/config/birthday";

const MELODY_NOTES = [
  392.0, 392.0, 440.0, 392.0, 523.25, 493.88,
  392.0, 392.0, 440.0, 392.0, 587.33, 523.25,
];

interface MusicPlayerProps {
  sfxEnabled: boolean;
  onToggleSfx: () => void;
}

export function MusicPlayer({ sfxEnabled, onToggleSfx }: MusicPlayerProps) {
  const { music } = birthdayConfig;
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);
  const useSynthRef = useRef(false);
  const userPausedRef = useRef(false);

  const stopSynth = useCallback(() => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  }, []);

  const playSynthNote = useCallback((freq: number) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 1.15);
  }, []);

  const startSynth = useCallback(async () => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === "suspended") {
      await audioCtxRef.current.resume().catch(() => {});
    }

    if (audioCtxRef.current.state !== "running") {
      return false;
    }

    stopSynth();
    playSynthNote(MELODY_NOTES[noteIdxRef.current % MELODY_NOTES.length]);
    noteIdxRef.current += 1;

    synthTimerRef.current = window.setInterval(() => {
      playSynthNote(MELODY_NOTES[noteIdxRef.current % MELODY_NOTES.length]);
      noteIdxRef.current += 1;
    }, 760);

    return true;
  }, [playSynthNote, stopSynth]);

  const startPlayback = useCallback(async () => {
    if (userPausedRef.current) return;

    if (!useSynthRef.current) {
      if (!audioRef.current) {
        const audio = new Audio(music.audioSrc);
        audio.loop = true;
        audio.volume = 0.45;
        audioRef.current = audio;
      }

      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return true;
      } catch (err) {
        // Distinguish missing audio file vs browser autoplay block
        if (err instanceof DOMException && err.name === "NotAllowedError") {
          return false;
        }
        useSynthRef.current = true;
      }
    }

    const started = await startSynth();
    if (started) {
      setIsPlaying(true);
    }
    return started;
  }, [music.audioSrc, startSynth]);

  useEffect(() => {
    let unlocked = false;

    const tryAutoStart = async () => {
      if (unlocked || userPausedRef.current) return;
      const ok = await startPlayback();
      if (ok) {
        unlocked = true;
        window.removeEventListener("pointerdown", handleInteraction);
        window.removeEventListener("keydown", handleInteraction);
      }
    };

    const handleInteraction = () => {
      tryAutoStart();
    };

    // Attempt immediate autoplay on page open, and fall back to first interaction if blocked
    tryAutoStart();
    window.addEventListener("pointerdown", handleInteraction, { passive: true });
    window.addEventListener("keydown", handleInteraction, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
      stopSynth();
      if (audioRef.current) audioRef.current.pause();
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, [startPlayback, stopSynth]);

  const togglePlayback = async () => {
    if (isPlaying) {
      userPausedRef.current = true;
      if (audioRef.current && !useSynthRef.current) {
        audioRef.current.pause();
      }
      stopSynth();
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    await startPlayback();
  };

  return (
    <div className="fixed top-3 right-3 z-40 flex items-center gap-2 sm:top-4 sm:right-5">
      <button
        type="button"
        onClick={onToggleSfx}
        aria-label={sfxEnabled ? "Mute sound effects" : "Enable sound effects"}
        title={sfxEnabled ? "Sound effects on" : "Sound effects off"}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white/85 text-[#6B4E9B] shadow-md backdrop-blur-xl transition hover:scale-105 hover:bg-white"
      >
        {sfxEnabled ? (
          <Volume2 className="h-4 w-4" />
        ) : (
          <VolumeX className="h-4 w-4 text-[#9E8B9E]" />
        )}
      </button>

      <button
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-white bg-white/85 py-1.5 pr-3.5 pl-2 shadow-md backdrop-blur-xl transition hover:scale-105 hover:bg-white"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-[#FF6B9D] to-[#B892FF] text-white">
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
          )}
        </span>
        <span className="hidden text-xs font-bold text-[#2D232E] sm:inline">
          {isPlaying ? "Music On" : music.title}
        </span>
        <Music
          className={`h-3.5 w-3.5 ${
            isPlaying ? "animate-pulse text-[#FF6B9D]" : "text-[#8A798D]"
          }`}
        />
      </button>
    </div>
  );
}
