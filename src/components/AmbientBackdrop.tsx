import React from "react";

const STAR_POSITIONS = [
  { top: "8%", left: "12%", delay: "0s", size: "w-2 h-2" },
  { top: "16%", left: "82%", delay: "1.1s", size: "w-2.5 h-2.5" },
  { top: "28%", left: "26%", delay: "0.6s", size: "w-1.5 h-1.5" },
  { top: "42%", left: "90%", delay: "1.8s", size: "w-2 h-2" },
  { top: "58%", left: "8%", delay: "2.3s", size: "w-2 h-2" },
  { top: "70%", left: "75%", delay: "0.9s", size: "w-1.5 h-1.5" },
  { top: "84%", left: "22%", delay: "1.5s", size: "w-2 h-2" },
];

export const AmbientBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Soft pastel pink & lavender blobs */}
      <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-pink-200/45 blur-3xl sm:h-96 sm:w-96" />
      <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-purple-200/40 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
      <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-rose-200/35 blur-3xl" />

      {/* Subtle twinkling sparkles */}
      {STAR_POSITIONS.map((star, idx) => (
        <span
          key={idx}
          style={{ top: star.top, left: star.left, animationDelay: star.delay }}
          className={`animate-twinkle absolute rounded-full bg-pink-300/70 shadow-[0_0_8px_rgba(244,114,182,0.45)] ${star.size}`}
        />
      ))}
    </div>
  );
};
