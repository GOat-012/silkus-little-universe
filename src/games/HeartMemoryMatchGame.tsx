import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { useUniverseProgress } from "../context/UniverseContext";

interface MatchCard {
  uid: number;
  symbol: string;
  label: string;
  matched: boolean;
}

const SYMBOLS = [
  { symbol: "💖", label: "Love" },
  { symbol: "🌸", label: "Blossom" },
  { symbol: "🎒", label: "School" },
  { symbol: "💌", label: "Letter" },
  { symbol: "✨", label: "Sparkle" },
  { symbol: "☕", label: "Coffee" },
  { symbol: "🌙", label: "Moon" },
  { symbol: "🦋", label: "Butterfly" },
];

function createShuffledDeck(): MatchCard[] {
  const doubled = [...SYMBOLS, ...SYMBOLS].map((item, idx) => ({
    uid: idx,
    symbol: item.symbol,
    label: item.label,
    matched: false,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export const HeartMemoryMatchGame: React.FC = () => {
  const { awardPoints } = useUniverseProgress();
  const [cards, setCards] = useState<MatchCard[]>(createShuffledDeck);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [won, setWon] = useState(false);

  const matchedPairs = cards.filter((c) => c.matched).length / 2;

  const handleRestart = () => {
    setCards(createShuffledDeck());
    setFlippedIndices([]);
    setMoves(0);
    setLocked(false);
    setWon(false);
  };

  useEffect(() => {
    if (flippedIndices.length !== 2) return;
    const [firstIdx, secondIdx] = flippedIndices;
    const first = cards[firstIdx];
    const second = cards[secondIdx];

    if (first.symbol === second.symbol) {
      setCards((prev) => {
        const next = prev.map((c, idx) =>
          idx === firstIdx || idx === secondIdx ? { ...c, matched: true } : c
        );
        if (next.every((c) => c.matched)) {
          setWon(true);
          awardPoints(25, "heart-match", moves + 1);
        }
        return next;
      });
      setFlippedIndices([]);
    } else {
      setLocked(true);
      const timer = window.setTimeout(() => {
        setFlippedIndices([]);
        setLocked(false);
      }, 650);
      return () => window.clearTimeout(timer);
    }
  }, [flippedIndices, cards, awardPoints, moves]);

  const handleFlip = (idx: number) => {
    if (locked || won) return;
    if (flippedIndices.includes(idx) || cards[idx].matched) return;
    if (flippedIndices.length === 1) {
      setMoves((m) => m + 1);
    }
    setFlippedIndices((prev) => [...prev, idx]);
  };

  return (
    <div className="rounded-3xl border border-pink-200 bg-white/90 p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl font-bold text-purple-950">
            Heart Memory Match 💞
          </h3>
          <p className="text-xs text-purple-800/75">
            Do cards flip karo aur matching romantic symbols dhoondho!
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-pink-100 px-3 py-1.5 text-pink-700">
            Pairs: {matchedPairs}/{SYMBOLS.length}
          </span>
          <span className="rounded-full bg-purple-100 px-3 py-1.5 text-purple-800">
            Moves: {moves}
          </span>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border border-pink-200 bg-white px-3 text-purple-900"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {won ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl bg-gradient-to-br from-pink-50 to-purple-50 p-6 text-center"
        >
          <Sparkles className="mx-auto mb-2 h-10 w-10 text-pink-500" />
          <h4 className="font-display text-3xl font-bold text-purple-950">
            Perfect Match, Silku! ❤️
          </h4>
          <p className="mt-1 text-sm text-purple-900/80">
            Saare {SYMBOLS.length} pairs {moves} moves mein match kar liye! +25 Love Points ✨
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2 text-sm font-semibold text-white"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Play Again</span>
          </button>
        </motion.div>
      ) : (
        <div className="mx-auto grid max-w-md grid-cols-4 gap-2.5 sm:gap-3">
          {cards.map((card, idx) => {
            const isRevealed = card.matched || flippedIndices.includes(idx);
            return (
              <motion.button
                key={card.uid}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => handleFlip(idx)}
                aria-label={isRevealed ? card.label : "Hidden heart card"}
                className={`flex aspect-square cursor-pointer items-center justify-center rounded-2xl border-2 text-2xl shadow-xs transition-all sm:text-3xl ${
                  card.matched
                    ? "border-emerald-300 bg-emerald-50"
                    : isRevealed
                    ? "border-pink-300 bg-white"
                    : "border-pink-200 bg-gradient-to-br from-pink-100 to-purple-100 hover:brightness-98"
                }`}
              >
                {isRevealed ? (
                  <span>{card.symbol}</span>
                ) : (
                  <Heart className="h-6 w-6 fill-pink-400/75 text-pink-500" />
                )}
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
};
