"use client";

import { motion } from "framer-motion";

const BURSTS = [
  { id: 1, x: "14%", y: "18%", color: "#FF6B9D", delay: 0 },
  { id: 2, x: "82%", y: "22%", color: "#B892FF", delay: 0.6 },
  { id: 3, x: "26%", y: "68%", color: "#F7B801", delay: 1.1 },
  { id: 4, x: "76%", y: "72%", color: "#7EC8E3", delay: 0.3 },
  { id: 5, x: "50%", y: "14%", color: "#FFA07A", delay: 0.9 },
];

export function Fireworks() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {BURSTS.map((b) => (
        <motion.svg
          key={b.id}
          viewBox="0 0 100 100"
          className="absolute h-24 w-24 sm:h-32 sm:w-32"
          style={{ left: b.x, top: b.y }}
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: [0.2, 1.15, 1.3], opacity: [0, 0.85, 0] }}
          transition={{
            duration: 2.4,
            delay: b.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 50 + Math.cos(angle) * 14;
            const y1 = 50 + Math.sin(angle) * 14;
            const x2 = 50 + Math.cos(angle) * 44;
            const y2 = 50 + Math.sin(angle) * 44;
            return (
              <g key={i}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={b.color}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx={x2} cy={y2} r="2.8" fill={b.color} />
              </g>
            );
          })}
        </motion.svg>
      ))}
    </div>
  );
}
