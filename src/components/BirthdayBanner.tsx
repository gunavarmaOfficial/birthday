"use client";

const FLAG_COLORS = [
  "#FF8FAB",
  "#FFE066",
  "#B892FF",
  "#7EC8E3",
  "#FFA07A",
  "#98F5E1",
  "#FF8FAB",
  "#FFE066",
  "#B892FF",
  "#7EC8E3",
  "#FFA07A",
  "#98F5E1",
];

export function BirthdayBanner() {
  return (
    <div
      className="pointer-events-none fixed top-0 left-0 right-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        className="h-10 w-full sm:h-14"
      >
        <path
          d="M0 4 Q 300 22, 600 8 T 1200 6"
          fill="none"
          stroke="#D6C2D9"
          strokeWidth="2.5"
        />
        {FLAG_COLORS.map((color, idx) => {
          const x = idx * 100 + 18;
          const yTop = idx % 2 === 0 ? 9 : 13;
          return (
            <polygon
              key={idx}
              points={`${x},${yTop} ${x + 64},${yTop} ${x + 32},${yTop + 38}`}
              fill={color}
              opacity="0.88"
            />
          );
        })}
      </svg>
    </div>
  );
}
