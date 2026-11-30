"use client";

const CONFETTI_PIECES = [
  { id: 1, left: "6%", color: "#FF8FAB", size: 9, duration: "9s", delay: "0s", shape: "circle" },
  { id: 2, left: "14%", color: "#B892FF", size: 8, duration: "11s", delay: "1.5s", shape: "rect" },
  { id: 3, left: "23%", color: "#FFE066", size: 10, duration: "10s", delay: "0.7s", shape: "star" },
  { id: 4, left: "34%", color: "#7EC8E3", size: 8, duration: "12s", delay: "2.3s", shape: "circle" },
  { id: 5, left: "45%", color: "#FFA07A", size: 9, duration: "9.5s", delay: "1.1s", shape: "rect" },
  { id: 6, left: "56%", color: "#FF8FAB", size: 10, duration: "11.5s", delay: "0.3s", shape: "heart" },
  { id: 7, left: "68%", color: "#B892FF", size: 8, duration: "10.5s", delay: "2.8s", shape: "circle" },
  { id: 8, left: "78%", color: "#FFE066", size: 11, duration: "9.8s", delay: "1.9s", shape: "star" },
  { id: 9, left: "87%", color: "#7EC8E3", size: 8, duration: "12.5s", delay: "0.5s", shape: "rect" },
  { id: 10, left: "94%", color: "#FFA07A", size: 9, duration: "10.2s", delay: "3.1s", shape: "heart" },
];

export function ConfettiBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft Pastel Clouds */}
      <div className="absolute top-14 left-[6%] h-14 w-36 rounded-full bg-white/55 blur-md" />
      <div className="absolute top-24 right-[8%] h-16 w-44 rounded-full bg-white/50 blur-md" />

      {/* Falling Confetti & Party Shapes */}
      {CONFETTI_PIECES.map((c) => (
        <div
          key={c.id}
          className="animate-confetti-fall absolute -top-10 opacity-0"
          style={{
            left: c.left,
            animationDuration: c.duration,
            animationDelay: c.delay,
          }}
        >
          {c.shape === "circle" && (
            <div
              className="rounded-full"
              style={{ width: c.size, height: c.size, backgroundColor: c.color }}
            />
          )}
          {c.shape === "rect" && (
            <div
              className="rounded-xs"
              style={{
                width: c.size,
                height: c.size * 1.4,
                backgroundColor: c.color,
              }}
            />
          )}
          {c.shape === "star" && (
            <svg width={c.size + 4} height={c.size + 4} viewBox="0 0 24 24" fill={c.color}>
              <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
            </svg>
          )}
          {c.shape === "heart" && (
            <svg width={c.size + 3} height={c.size + 3} viewBox="0 0 24 24" fill={c.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
