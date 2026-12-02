import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { useUniverseProgress } from "../context/UniverseContext";

interface HiddenHeartSpot {
  id: string;
  x: number; // %
  y: number; // %
  clue: string;
}

const HIDDEN_HEARTS: HiddenHeartSpot[] = [
  { id: "h1", x: 16, y: 20, clue: "Chaand ke paas" },
  { id: "h2", x: 79, y: 18, clue: "Baadalon ke peeche" },
  { id: "h3", x: 46, y: 31, clue: "Taaron ke beech" },
  { id: "h4", x: 25, y: 58, clue: "Pahadi ki choti par" },
  { id: "h5", x: 64, y: 52, clue: "Ped ki shaakhaon mein" },
  { id: "h6", x: 84, y: 74, clue: "Phoolon ki kyari mein" },
  { id: "h7", x: 42, y: 79, clue: "School notebook ke paas" },
  { id: "h8", x: 14, y: 84, clue: "Kone ke gulab mein" },
];

export const HiddenHeartsGame: React.FC = () => {
  const { awardPoints } = useUniverseProgress();
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [lastClue, setLastClue] = useState<string>("Scene par tap karke 8 chhupe hue hearts dhoondho!");

  const allFound = foundIds.length === HIDDEN_HEARTS.length;

  const handleFind = (spot: HiddenHeartSpot) => {
    if (foundIds.includes(spot.id)) return;
    const next = [...foundIds, spot.id];
    setFoundIds(next);
    setLastClue(`Mil gaya! (${spot.clue}) ❤️`);
    if (next.length === HIDDEN_HEARTS.length) {
      awardPoints(25, "hidden-hearts", HIDDEN_HEARTS.length);
    }
  };

  const handleRestart = () => {
    setFoundIds([]);
    setLastClue("Scene par tap karke 8 chhupe hue hearts dhoondho!");
  };

  return (
    <div className="rounded-3xl border border-pink-200 bg-white/90 p-4 shadow-sm sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl font-bold text-purple-950">
            Find the Hidden Hearts 🔍❤️
          </h3>
          <p className="text-xs text-purple-800/80">{lastClue}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-pink-100 px-3.5 py-1.5 text-xs font-bold text-pink-700">
            Found: {foundIds.length} / {HIDDEN_HEARTS.length}
          </span>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border border-purple-200 bg-purple-50 px-3 text-xs font-semibold text-purple-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Illustrated Interactive Scene */}
      <div className="relative h-[320px] w-full overflow-hidden rounded-3xl border border-purple-200 bg-gradient-to-b from-[#2c154a] via-[#5b2d78] to-[#f4a8c8] sm:h-[380px]">
        {/* Decorative Illustrated SVG Landscape */}
        <svg
          viewBox="0 0 800 450"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Crescent Moon */}
          <circle cx="135" cy="95" r="42" fill="#fde68a" opacity="0.92" />
          <circle cx="152" cy="86" r="36" fill="#2f174e" />
          {/* Clouds */}
          <ellipse cx="620" cy="85" rx="75" ry="28" fill="#fbcfe8" opacity="0.32" />
          <ellipse cx="660" cy="95" rx="58" ry="22" fill="#e9d5ff" opacity="0.35" />
          {/* Stars */}
          <circle cx="320" cy="70" r="3" fill="#fff" opacity="0.8" />
          <circle cx="370" cy="140" r="4" fill="#fde68a" opacity="0.9" />
          <circle cx="480" cy="60" r="3" fill="#fff" opacity="0.7" />
          {/* Hills */}
          <path d="M0 320 Q180 210 380 310 T800 280 L800 450 L0 450 Z" fill="#6b3483" opacity="0.75" />
          <path d="M0 360 Q240 270 500 350 T800 340 L800 450 L0 450 Z" fill="#9d4edd" opacity="0.55" />
          {/* Tree silhouette */}
          <rect x="505" y="210" width="16" height="125" rx="6" fill="#3c1854" />
          <circle cx="513" cy="200" r="55" fill="#4c1d6b" opacity="0.85" />
          {/* Open Notebook on grass */}
          <rect x="305" y="335" width="76" height="50" rx="6" fill="#fff9fc" opacity="0.88" />
          <line x1="343" y1="335" x2="343" y2="385" stroke="#f472b6" strokeWidth="2" />
        </svg>

        {/* Hidden Heart Hotspots */}
        {HIDDEN_HEARTS.map((spot) => {
          const found = foundIds.includes(spot.id);
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => handleFind(spot)}
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              aria-label={`Hidden heart near ${spot.clue}`}
              className="absolute flex h-12 w-12 cursor-pointer items-center justify-center rounded-full focus:outline-none"
            >
              {found ? (
                <motion.div
                  initial={{ scale: 0.3, rotate: -15 }}
                  animate={{ scale: 1.2, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 14 }}
                  className="flex items-center justify-center"
                >
                  <Heart className="h-7 w-7 fill-pink-400 text-white drop-shadow-[0_0_12px_rgba(244,114,182,0.95)]" />
                </motion.div>
              ) : (
                <Heart className="h-5 w-5 fill-pink-200/25 text-pink-100/45 transition-transform hover:scale-125" />
              )}
            </button>
          );
        })}

        {allFound && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute inset-x-4 bottom-4 rounded-2xl border border-pink-200 bg-white/95 p-4 text-center shadow-lg"
          >
            <p className="flex items-center justify-center gap-1.5 font-display text-xl font-bold text-purple-950">
              <Sparkles className="h-5 w-5 text-pink-500" />
              Saare Hearts Mil Gaye, Silku! ❤️
            </p>
            <p className="mt-1 text-xs text-purple-900/80">
              Bilkul aise hi, chhoti-chhoti khushiyan humare aas-paas hi chhupi hoti hain. +25 Love Points!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
