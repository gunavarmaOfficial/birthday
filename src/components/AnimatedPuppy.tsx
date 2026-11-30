"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface AnimatedPuppyProps {
  variant?: "sunny" | "biscuit" | "coco";
  hatColor?: string;
  walking?: boolean;
  onClick?: () => void;
  label?: string;
  className?: string;
}

const COAT_PALETTES = {
  sunny: { main: "#F5C27D", ear: "#D9954E", belly: "#FFF5E4" },
  biscuit: { main: "#FFF0DC", ear: "#E0B489", belly: "#FFFFFF" },
  coco: { main: "#A67358", ear: "#6E4733", belly: "#F3DEC9" },
};

export function AnimatedPuppy({
  variant = "sunny",
  hatColor = "#7EC8E3",
  walking = false,
  onClick,
  label,
  className = "",
}: AnimatedPuppyProps) {
  const [jumping, setJumping] = useState(false);
  const coat = COAT_PALETTES[variant];

  const handleTap = () => {
    setJumping(true);
    setTimeout(() => setJumping(false), 600);
    onClick?.();
  };

  return (
    <motion.button
      type="button"
      onClick={handleTap}
      aria-label={label ?? `Animated ${variant} puppy`}
      animate={
        jumping
          ? { y: [0, -28, 0], scale: [1, 1.08, 1] }
          : walking
          ? { x: [-18, 18, -18], y: [0, -5, 0] }
          : { y: [0, -3, 0] }
      }
      transition={{
        duration: jumping ? 0.55 : walking ? 4.2 : 2.6,
        repeat: jumping ? 0 : Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.07 }}
      className={`group relative inline-flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-[#FF6B9D] ${className}`}
    >
      <svg
        viewBox="0 0 180 180"
        className="h-32 w-32 drop-shadow-md sm:h-40 sm:w-40"
      >
        {/* Wagging Tail */}
        <motion.path
          d="M132 126 Q158 108 152 90"
          stroke={coat.ear}
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
          animate={{ rotate: [-14, 18, -14] }}
          transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "132px 126px" }}
        />

        {/* Birthday Hat */}
        <polygon
          points="90,8 70,44 110,44"
          fill={hatColor}
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <circle cx="90" cy="9" r="6" fill="#FFE066" stroke="#FFF" strokeWidth="1.5" />

        {/* Body */}
        <ellipse cx="92" cy="132" rx="40" ry="32" fill={coat.main} />
        <ellipse cx="90" cy="136" rx="22" ry="20" fill={coat.belly} />

        {/* Collar */}
        <path
          d="M62 108 Q90 118 118 108"
          stroke="#FF6B9D"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="90" cy="116" r="5" fill="#FFE066" />

        {/* Floppy Ears */}
        <ellipse
          cx="46"
          cy="78"
          rx="14"
          ry="26"
          transform="rotate(14 46 78)"
          fill={coat.ear}
        />
        <ellipse
          cx="134"
          cy="78"
          rx="14"
          ry="26"
          transform="rotate(-14 134 78)"
          fill={coat.ear}
        />

        {/* Head */}
        <ellipse cx="90" cy="74" rx="38" ry="34" fill={coat.main} />

        {/* Snout */}
        <ellipse cx="90" cy="86" rx="18" ry="13" fill={coat.belly} />
        <ellipse cx="90" cy="80" rx="6.5" ry="4.5" fill="#2D232E" />
        <path
          d="M84 89 Q90 95 96 89"
          stroke="#2D232E"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Cute Pink Tongue */}
        <path d="M87 92 Q90 101 93 92 Z" fill="#FF8FAB" />

        {/* Blinking Eyes */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 3.8, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
          style={{ transformOrigin: "90px 67px" }}
        >
          <circle cx="74" cy="67" r="5" fill="#2D232E" />
          <circle cx="72.5" cy="65.5" r="1.8" fill="#FFFFFF" />
          <circle cx="106" cy="67" r="5" fill="#2D232E" />
          <circle cx="104.5" cy="65.5" r="1.8" fill="#FFFFFF" />
        </motion.g>

        {/* Paws */}
        <ellipse cx="68" cy="160" rx="12" ry="8" fill={coat.belly} />
        <ellipse cx="112" cy="160" rx="12" ry="8" fill={coat.belly} />
      </svg>

      {label && (
        <span className="mt-1 rounded-full border border-white bg-white/90 px-3.5 py-1 text-xs font-bold text-[#2D232E] shadow-xs transition group-hover:bg-[#FFE4EE] group-hover:text-[#D6336C]">
          {label}
        </span>
      )}
    </motion.button>
  );
}
