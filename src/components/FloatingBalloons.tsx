"use client";

interface BalloonSpec {
  id: number;
  left: string;
  size: number;
  color: string;
  highlight: string;
  duration: string;
  delay: string;
}

const BALLOONS: BalloonSpec[] = [
  { id: 1, left: "5%", size: 54, color: "#FF8FAB", highlight: "#FFC2D1", duration: "14s", delay: "0s" },
  { id: 2, left: "16%", size: 44, color: "#B892FF", highlight: "#E2D4FF", duration: "17s", delay: "2.5s" },
  { id: 3, left: "28%", size: 58, color: "#7EC8E3", highlight: "#C6EAFA", duration: "15s", delay: "5s" },
  { id: 4, left: "44%", size: 42, color: "#FFE066", highlight: "#FFF3B0", duration: "18s", delay: "1.2s" },
  { id: 5, left: "60%", size: 52, color: "#FFA07A", highlight: "#FFD4C2", duration: "16s", delay: "3.8s" },
  { id: 6, left: "76%", size: 48, color: "#FF8FAB", highlight: "#FFC2D1", duration: "13.5s", delay: "0.7s" },
  { id: 7, left: "88%", size: 56, color: "#B892FF", highlight: "#E2D4FF", duration: "16.5s", delay: "4.2s" },
  { id: 8, left: "94%", size: 40, color: "#98F5E1", highlight: "#D4FCF3", duration: "19s", delay: "6s" },
];

interface FloatingBalloonsProps {
  density?: "normal" | "party";
}

export function FloatingBalloons({ density = "normal" }: FloatingBalloonsProps) {
  const list = density === "party" ? BALLOONS : BALLOONS.slice(0, 6);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {list.map((b) => (
        <div
          key={b.id}
          className="animate-balloon absolute -bottom-32 opacity-0"
          style={{
            left: b.left,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        >
          <svg
            width={b.size}
            height={b.size * 1.45}
            viewBox="0 0 60 88"
            fill="none"
          >
            {/* String */}
            <path
              d="M30 56 C27 65, 34 74, 29 86"
              stroke="#9E8B9E"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.6"
            />
            {/* Knot */}
            <path d="M27 55 L33 55 L30 59 Z" fill={b.color} />
            {/* Balloon Body */}
            <ellipse cx="30" cy="28" rx="22" ry="27" fill={b.color} />
            {/* Glossy Highlight */}
            <ellipse
              cx="21"
              cy="19"
              rx="6"
              ry="11"
              transform="rotate(-18 21 19)"
              fill={b.highlight}
              opacity="0.7"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
