"use client";

import { motion } from "framer-motion";

interface AnimatedTeddyBearProps {
  size?: "sm" | "md" | "lg";
  isHugging?: boolean;
  isCelebrating?: boolean;
  showHat?: boolean;
  showGift?: boolean;
  showHeartBalloon?: boolean;
  onTeddyClick?: () => void;
  onGiftClick?: () => void;
  onHeartClick?: () => void;
  className?: string;
}

export function AnimatedTeddyBear({
  size = "md",
  isHugging = false,
  isCelebrating = false,
  showHat = true,
  showGift = false,
  showHeartBalloon = false,
  onTeddyClick,
  onGiftClick,
  onHeartClick,
  className = "",
}: AnimatedTeddyBearProps) {
  const dims =
    size === "sm"
      ? "w-28 h-32 sm:w-32 sm:h-36"
      : size === "lg"
      ? "w-52 h-60 sm:w-64 sm:h-72"
      : "w-36 h-44 sm:w-44 sm:h-52";

  return (
    <div className={`relative inline-flex items-end justify-center ${className}`}>
      {/* Optional Heart-Shaped Balloon */}
      {showHeartBalloon && (
        <motion.button
          type="button"
          onClick={onHeartClick}
          aria-label="Tap heart balloon to reveal photo"
          animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.92 }}
          className="absolute -top-10 -left-6 z-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B9D] sm:-left-10"
        >
          <svg width="64" height="88" viewBox="0 0 64 88" fill="none">
            <path
              d="M32 52 C28 65, 36 74, 34 86"
              stroke="#D6336C"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M32 50 C32 50 8 35 8 20 C8 11 15 5 23 5 C28 5 31 8 32 11 C33 8 36 5 41 5 C49 5 56 11 56 20 C56 35 32 50 32 50 Z"
              fill="#FF6B9D"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <ellipse
              cx="20"
              cy="17"
              rx="4"
              ry="7"
              transform="rotate(-20 20 17)"
              fill="#FFC2D1"
              opacity="0.75"
            />
          </svg>
        </motion.button>
      )}

      {/* Main Teddy Bear Character */}
      <motion.div
        onClick={onTeddyClick}
        role={onTeddyClick ? "button" : undefined}
        tabIndex={onTeddyClick ? 0 : undefined}
        onKeyDown={
          onTeddyClick
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") onTeddyClick();
              }
            : undefined
        }
        aria-label={onTeddyClick ? "Tap teddy bear for a hug" : undefined}
        animate={
          isCelebrating
            ? { y: [0, -14, 0], rotate: [-2, 2, -2] }
            : isHugging
            ? { scale: [1, 1.08, 1.03] }
            : { y: [0, -4, 0] }
        }
        transition={{
          duration: isCelebrating ? 1.2 : isHugging ? 0.5 : 3,
          repeat: isHugging ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className={`relative ${dims} ${
          onTeddyClick ? "cursor-pointer" : ""
        } select-none`}
      >
        <svg viewBox="0 0 200 230" className="h-full w-full drop-shadow-md">
          <defs>
            <radialGradient id="teddyFur" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#E6B17A" />
              <stop offset="70%" stopColor="#C98A52" />
              <stop offset="100%" stopColor="#A96B38" />
            </radialGradient>
            <radialGradient id="teddyCream" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFF7EB" />
              <stop offset="100%" stopColor="#F5DEC0" />
            </radialGradient>
          </defs>

          {/* Party Hat */}
          {showHat && (
            <g>
              <polygon
                points="100,6 76,52 124,52"
                fill="#FF8FAB"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <path d="M84 36 L116 36" stroke="#FFE066" strokeWidth="4" />
              <circle cx="100" cy="7" r="7" fill="#FFE066" stroke="#FFF" strokeWidth="2" />
            </g>
          )}

          {/* Ears */}
          <circle cx="56" cy="60" r="22" fill="url(#teddyFur)" />
          <circle cx="56" cy="60" r="12" fill="url(#teddyCream)" />
          <circle cx="144" cy="60" r="22" fill="url(#teddyFur)" />
          <circle cx="144" cy="60" r="12" fill="url(#teddyCream)" />

          {/* Body */}
          <ellipse cx="100" cy="158" rx="48" ry="52" fill="url(#teddyFur)" />
          <ellipse cx="100" cy="162" rx="30" ry="34" fill="url(#teddyCream)" />

          {/* Bowtie */}
          <polygon points="100,124 82,115 82,133" fill="#B892FF" />
          <polygon points="100,124 118,115 118,133" fill="#B892FF" />
          <circle cx="100" cy="124" r="5" fill="#FFE066" />

          {/* Head */}
          <ellipse cx="100" cy="88" rx="46" ry="42" fill="url(#teddyFur)" />

          {/* Snout */}
          <ellipse cx="100" cy="98" rx="20" ry="15" fill="url(#teddyCream)" />
          <ellipse cx="100" cy="92" rx="7" ry="5" fill="#4A2C1D" />
          <path
            d="M93 102 Q100 109 107 102"
            stroke="#4A2C1D"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Rosy Cheeks */}
          <ellipse cx="69" cy="96" rx="8" ry="5" fill="#FF8FAB" opacity="0.55" />
          <ellipse cx="131" cy="96" rx="8" ry="5" fill="#FF8FAB" opacity="0.55" />

          {/* Eyes */}
          <circle cx="81" cy="80" r="5.5" fill="#2D232E" />
          <circle cx="79" cy="78" r="2" fill="#FFFFFF" />
          <circle cx="119" cy="80" r="5.5" fill="#2D232E" />
          <circle cx="117" cy="78" r="2" fill="#FFFFFF" />

          {/* Left Arm */}
          <motion.g
            animate={isHugging ? { rotate: 24, x: 10 } : { rotate: [0, 6, 0] }}
            transition={{ duration: isHugging ? 0.35 : 2.5, repeat: isHugging ? 0 : Infinity }}
            style={{ transformOrigin: "58px 140px" }}
          >
            <ellipse
              cx="48"
              cy="154"
              rx="15"
              ry="26"
              transform="rotate(24 48 154)"
              fill="url(#teddyFur)"
            />
          </motion.g>

          {/* Right Waving Arm */}
          <motion.g
            animate={
              isHugging
                ? { rotate: -24, x: -10 }
                : { rotate: [-14, 18, -14] }
            }
            transition={{
              duration: isHugging ? 0.35 : 1.4,
              repeat: isHugging ? 0 : Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "142px 138px" }}
          >
            <ellipse
              cx="154"
              cy="132"
              rx="15"
              ry="26"
              transform="rotate(-35 154 132)"
              fill="url(#teddyFur)"
            />
          </motion.g>

          {/* Feet */}
          <ellipse cx="74" cy="206" rx="20" ry="14" fill="url(#teddyFur)" />
          <ellipse cx="74" cy="206" rx="11" ry="7" fill="url(#teddyCream)" />
          <ellipse cx="126" cy="206" rx="20" ry="14" fill="url(#teddyFur)" />
          <ellipse cx="126" cy="206" rx="11" ry="7" fill="url(#teddyCream)" />
        </svg>
      </motion.div>

      {/* Optional Mini Gift Box Held by Teddy */}
      {showGift && (
        <motion.button
          type="button"
          onClick={onGiftClick}
          aria-label="Tap teddy's gift to reveal message"
          whileHover={{ scale: 1.12, rotate: -4 }}
          whileTap={{ scale: 0.92 }}
          className="relative -ml-6 mb-2 z-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF6B9D]"
        >
          <div className="h-14 w-14 rounded-xl border-2 border-white bg-gradient-to-b from-[#B892FF] to-[#9D6BFF] shadow-lg">
            <div className="mx-auto h-full w-3 bg-[#FFE066]" />
            <div className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-[#FFE066]" />
            <div className="absolute -top-2.5 left-1/2 h-3.5 w-6 -translate-x-1/2 rounded-full border-2 border-[#FFE066] bg-[#FFF8D6]" />
          </div>
        </motion.button>
      )}
    </div>
  );
}
