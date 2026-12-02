import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, RotateCcw, Sparkles, ArrowRight } from "lucide-react";
import { knowGautamQuestions } from "../data/quiz";
import { useUniverseProgress } from "../context/UniverseContext";

export const KnowGautamGame: React.FC = () => {
  const { awardPoints } = useUniverseProgress();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = knowGautamQuestions[currentIdx];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < knowGautamQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      awardPoints(15 + score * 3, "know-gautam", score);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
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
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 text-pink-600">
          <Sparkles className="h-8 w-8" />
        </div>
        <h3 className="font-display text-3xl font-bold text-purple-950">
          Quiz Complete, Silku! ❤️
        </h3>
        <p className="mt-2 text-base font-semibold text-pink-600">
          Your Score: {score} / {knowGautamQuestions.length}
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-purple-900/80">
          {score >= knowGautamQuestions.length - 1
            ? "Waah! Tum Gautam aur humari chhoti si duniya ko dil se jaanti ho! 🥰"
            : "Score chahe jo bhi ho, tumhara yahan hona hi sabse special hai! 💕"}
        </p>
        <p className="mt-3 text-xs font-medium text-purple-700/75">
          +{15 + score * 3} Love Points added ✨
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-6 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Play Again</span>
        </button>
      </motion.div>
    );
  }

  const progressPct = ((currentIdx + (isAnswered ? 1 : 0)) / knowGautamQuestions.length) * 100;

  return (
    <div className="rounded-3xl border border-pink-200 bg-white/90 p-5 shadow-sm sm:p-7">
      {/* Progress bar */}
      <div className="mb-5">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-purple-800">
          <span>
            Question {currentIdx + 1} of {knowGautamQuestions.length}
          </span>
          <span className="text-pink-600">Score: {score}</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-pink-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <h3 className="font-display text-2xl font-bold text-purple-950 sm:text-3xl">
        {currentQuestion.question}
      </h3>
      <p className="mt-1.5 text-xs text-purple-700/75">Hint: {currentQuestion.hint}</p>

      <div className="mt-5 grid grid-cols-1 gap-3">
        {currentQuestion.options.map((opt, idx) => {
          const isThisSelected = selectedOption === idx;
          const isThisCorrect = idx === currentQuestion.correctIndex;
          let style =
            "border-pink-200/80 bg-pink-50/40 text-purple-950 hover:border-pink-300 hover:bg-pink-50";

          if (isAnswered) {
            if (isThisCorrect) {
              style = "border-emerald-300 bg-emerald-50 text-emerald-900";
            } else if (isThisSelected) {
              style = "border-rose-300 bg-rose-50 text-rose-900";
            } else {
              style = "border-purple-100 bg-white/60 text-purple-900/50";
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={isAnswered}
              onClick={() => handleSelect(idx)}
              className={`flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition sm:text-base ${style}`}
            >
              <span>{opt}</span>
              {isAnswered && isThisCorrect && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              )}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 rounded-2xl border border-purple-100 bg-purple-50/75 p-4"
        >
          <p className="text-sm font-medium text-purple-950">
            {isCorrect ? currentQuestion.feedbackCorrect : currentQuestion.feedbackWrong}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white shadow-xs"
          >
            <span>
              {currentIdx + 1 < knowGautamQuestions.length ? "Next Question" : "See Result"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </div>
  );
};
