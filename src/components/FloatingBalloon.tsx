"use client";

import { motion } from "framer-motion";
import type { BalloonSurpriseItem } from "@/config/birthday";

interface FloatingBalloonProps {
  item: BalloonSurpriseItem;
  index: number;
  isPopped: boolean;
  onPop: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function FloatingBalloon({
  item,
  index,
  isPopped,
  onPop,
}: FloatingBalloonProps) {
  const duration = 3.2 + (index % 4) * 0.6;
  const xOffset = index % 2 === 0 ? 6 : -6;

  if (isPopped) {
    return null;
  }

  return (
    <motion.button
      type="button"
      onClick={onPop}
      aria-label={`Pop balloon ${item.label}: ${item.title}`}
      animate={{
        y: [-6, 8, -6],
        x: [-xOffset, xOffset, -xOffset],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: index * 0.15,
      }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.85 }}
      className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-[#FF6B9D]"
    >
      <svg
        width="82"
        height="112"
        viewBox="0 0 82 112"
        className="drop-shadow-md transition-transform"
      >
        <path
          d="M41 72 C36 86, 46 96, 40 110"
          stroke="#9E8B9E"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M37 70 L45 70 L41 75 Z" fill={item.color} />
        <ellipse
          cx="41"
          cy="37"
          rx="30"
          ry="35"
          fill={item.color}
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <ellipse
          cx="29"
          cy="25"
          rx="7"
          ry="13"
          transform="rotate(-20 29 25)"
          fill={item.highlight}
          opacity="0.75"
        />
        <text
          x="41"
          y="43"
          textAnchor="middle"
          fill={item.color === "#FFFFFF" ? "#D6336C" : "#FFFFFF"}
          fontSize="16"
          fontWeight="bold"
        >
          {item.label}
        </text>
      </svg>
    </motion.button>
  );
}
