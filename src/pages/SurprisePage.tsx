import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, CalendarHeart, Check } from "lucide-react";
import { universeConfig } from "../data/config";
import { memories } from "../data/memories";
import { useUniverseProgress } from "../context/UniverseContext";

export const SurprisePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { state, sendVirtualHug, setDreamDateChoice } = useUniverseProgress();

  const [showHugAnimation, setShowHugAnimation] = useState(false);
  const [showDateInvite, setShowDateInvite] = useState(
    searchParams.get("openDate") === "true"
  );

  useEffect(() => {
    if (searchParams.get("openDate") === "true") {
      setShowDateInvite(true);
    }
  }, [searchParams]);

  const featuredPhoto =
    memories.find((m) => m.id === universeConfig.finalEnding.featuredMemoryId) ??
    memories[0];

  const whatsappHugUrl = `https://wa.me/${universeConfig.finalEnding.whatsappHug.phoneNumber}?text=${encodeURIComponent(
    universeConfig.finalEnding.whatsappHug.prefilledMessage
  )}`;

  const handleHugClick = () => {
    sendVirtualHug();
    setShowHugAnimation(true);
    window.setTimeout(() => setShowHugAnimation(false), 3200);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-[2rem] border border-pink-200/80 bg-gradient-to-b from-[#2b1447] via-[#4a1847] to-[#2e1038] px-5 py-8 text-center text-white shadow-[0_24px_70px_-20px_rgba(88,28,135,0.55)] sm:px-10 sm:py-12"
      >
        {/* Soft glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-pink-400/25 blur-3xl"
        />

        {/* Real photo Polaroid spotlight */}
        <div className="relative mx-auto mb-6 max-w-[260px] rounded-2xl border border-pink-200/35 bg-white p-2.5 pb-4 text-purple-950 shadow-2xl sm:max-w-[300px]">
          <div
            className="overflow-hidden rounded-xl bg-pink-50"
            style={{
              aspectRatio: `${featuredPhoto.width} / ${featuredPhoto.height}`,
              maxHeight: "300px",
            }}
          >
            <img
              src={featuredPhoto.src}
              alt={featuredPhoto.alt}
              className="h-full w-full object-contain"
            />
          </div>
          <p className="font-hand mt-2 text-2xl font-semibold text-purple-950">
            {universeConfig.coupleTitle}
          </p>
        </div>

        <h1 className="font-display text-4xl font-bold text-pink-100 sm:text-5xl">
          {universeConfig.finalEnding.heading}
        </h1>

        <div className="mx-auto mt-4 max-w-xl space-y-3 text-sm leading-relaxed text-pink-100/90 sm:text-base">
          {universeConfig.finalEnding.lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        <p className="font-hand mt-5 text-3xl font-bold text-pink-200 sm:text-4xl">
          {universeConfig.finalEnding.closingHighlight}
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappHugUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleHugClick}
            className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110 sm:w-auto"
          >
            <span>{universeConfig.finalEnding.hugButtonText}</span>
          </a>

          <button
            type="button"
            onClick={() => setShowDateInvite((v) => !v)}
            className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-pink-200/40 bg-white/12 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
          >
            <CalendarHeart className="h-4 w-4 text-pink-200" />
            <span>{universeConfig.finalEnding.dateButtonText}</span>
          </button>
        </div>

        {/* Cute Hug Burst Animation */}
        <AnimatePresence>
          {showHugAnimation && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="relative mx-auto mt-6 max-w-md rounded-2xl border border-pink-300/35 bg-white/15 p-4 backdrop-blur-md"
            >
              <div className="mb-1 flex justify-center gap-2">
                {[0, 1, 2, 3].map((i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -10, 0], scale: [1, 1.25, 1] }}
                    transition={{ repeat: Infinity, duration: 1.1, delay: i * 0.15 }}
                  >
                    <Heart className="h-5 w-5 fill-pink-300 text-pink-200" />
                  </motion.span>
                ))}
              </div>
              <p className="text-sm font-medium text-pink-50">
                {universeConfig.finalEnding.hugResponseText}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>

      {/* Romantic Date Invitation Card */}
      <AnimatePresence>
        {showDateInvite && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="glass-card rounded-3xl p-6 text-center sm:p-8"
          >
            <Sparkles className="mx-auto mb-2 h-8 w-8 text-pink-500" />
            <h2 className="font-display text-3xl font-bold text-purple-950">
              {universeConfig.finalEnding.dateInvite.title}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-purple-900/80 sm:text-base">
              {universeConfig.finalEnding.dateInvite.message}
            </p>

            <div className="mx-auto mt-5 grid max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
              {universeConfig.finalEnding.dateInvite.options.map((opt) => {
                const chosen = state.dreamDateChoice === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDreamDateChoice(opt)}
                    className={`flex min-h-[48px] cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                      chosen
                        ? "border-pink-400 bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm"
                        : "border-pink-200 bg-white text-purple-950 hover:bg-pink-50"
                    }`}
                  >
                    <span>{opt}</span>
                    {chosen && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {state.dreamDateChoice && (
              <p className="mt-4 text-sm font-semibold text-pink-600">
                Date idea locked: &ldquo;{state.dreamDateChoice}&rdquo; — Bas ab tumhara &ldquo;haan&rdquo; chahiye! ❤️
              </p>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
};
