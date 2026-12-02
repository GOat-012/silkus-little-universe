import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, RotateCcw, ArrowRight, Camera } from "lucide-react";
import { guessMemoryRounds } from "../data/quiz";
import { memories } from "../data/memories";
import { useUniverseProgress } from "../context/UniverseContext";

export const GuessMemoryGame: React.FC = () => {
  const { awardPoints } = useUniverseProgress();
  const [roundIdx, setRoundIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const round = guessMemoryRounds[roundIdx];
  const photo = memories.find((m) => m.id === round.memoryId) ?? memories[0];
  const answered = selected !== null;

  const handleChoose = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    if (idx === round.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 < guessMemoryRounds.length) {
      setRoundIdx((prev) => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
      awardPoints(15 + score * 3, "guess-memory", score);
    }
  };

  const handleRestart = () => {
    setRoundIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-pink-200 bg-white/90 p-6 text-center shadow-sm sm:p-8"
      >
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-purple-600">
          <Camera className="h-8 w-8" />
        </div>
        <h3 className="font-display text-3xl font-bold text-purple-950">
          Memories Revisited! 📸
        </h3>
        <p className="mt-2 text-base font-semibold text-pink-600">
          Score: {score} / {guessMemoryRounds.length}
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-purple-900/80">
          Har photo mein humari ek pyaari si yaad basi hai, Silku. +{15 + score * 3} Love Points earned!
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-6 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Play Again</span>
        </button>
      </motion.div>
    );
  }

  return (
    <div className="rounded-3xl border border-pink-200 bg-white/90 p-5 shadow-sm sm:p-7">
      <div className="mb-4 flex items-center justify-between text-xs font-semibold text-purple-800">
        <span>
          Memory {roundIdx + 1} of {guessMemoryRounds.length}
        </span>
        <span className="text-pink-600">Score: {score}</span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:items-center">
        {/* Polaroid photo reveal */}
        <div className="mx-auto w-full max-w-xs rounded-2xl border border-pink-100 bg-white p-2.5 pb-4 shadow-md">
          <div
            className="overflow-hidden rounded-xl bg-pink-50"
            style={{ aspectRatio: `${photo.width} / ${photo.height}`, maxHeight: "300px" }}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="h-full w-full object-contain"
            />
          </div>
          <p className="font-hand mt-2 text-center text-xl text-purple-950">
            {answered ? round.revealNote : "Guess the memory vibe ❤️"}
          </p>
        </div>

        {/* Options */}
        <div>
          <h3 className="font-display text-2xl font-bold text-purple-950">
            {round.prompt}
          </h3>

          <div className="mt-4 space-y-2.5">
            {round.options.map((opt, idx) => {
              const isCorrectOpt = idx === round.correctIndex;
              const isSelected = selected === idx;
              let style =
                "border-pink-200/80 bg-pink-50/40 text-purple-950 hover:bg-pink-50";
              if (answered) {
                if (isCorrectOpt) {
                  style = "border-emerald-300 bg-emerald-50 text-emerald-900";
                } else if (isSelected) {
                  style = "border-rose-300 bg-rose-50 text-rose-900";
                } else {
                  style = "border-purple-100 bg-white/60 text-purple-900/50";
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => handleChoose(idx)}
                  className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-left text-sm font-medium transition ${style}`}
                >
                  <span>{opt}</span>
                  {answered && isCorrectOpt && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                </button>
              );
            })}
          </div>

          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4"
            >
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white shadow-xs"
              >
                <span>
                  {roundIdx + 1 < guessMemoryRounds.length ? "Next Photo" : "Finish Round"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
