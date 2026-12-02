import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Sparkles, Stars } from "lucide-react";
import { universeConfig } from "../data/config";
import { useUniverseProgress } from "../context/UniverseContext";

export const WelcomePage: React.FC = () => {
  const navigate = useNavigate();
  const { enterUniverse } = useUniverseProgress();

  const stars = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        top: `${(i * 29 + 7) % 94}%`,
        left: `${(i * 43 + 11) % 94}%`,
        size: i % 3 === 0 ? 3 : 2,
        delay: (i % 7) * 0.45,
        duration: 2.8 + (i % 4) * 0.7,
      })),
    []
  );

  const floatingHearts = useMemo(
    () => [
      { left: "12%", top: "22%", delay: 0, size: 18 },
      { left: "82%", top: "18%", delay: 0.9, size: 22 },
      { left: "20%", top: "74%", delay: 1.5, size: 16 },
      { left: "78%", top: "70%", delay: 0.4, size: 20 },
      { left: "50%", top: "14%", delay: 1.9, size: 14 },
    ],
    []
  );

  const handleEnter = () => {
    enterUniverse();
    navigate("/home");
  };

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#170c2b] via-[#2b1447] to-[#4a1847] px-5 py-10 text-white">
      {/* Dreamy sky radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-pink-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-purple-400/25 blur-3xl"
      />

      {/* Twinkling stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((star) => (
          <motion.span
            key={star.id}
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
            }}
            animate={{ opacity: [0.2, 0.95, 0.25], scale: [0.85, 1.25, 0.9] }}
            transition={{
              repeat: Infinity,
              duration: star.duration,
              delay: star.delay,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-pink-100 shadow-[0_0_8px_rgba(255,228,242,0.8)]"
          />
        ))}
      </div>

      {/* Floating glowing hearts */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {floatingHearts.map((h, i) => (
          <motion.div
            key={i}
            style={{ left: h.left, top: h.top }}
            animate={{ y: [0, -14, 0], opacity: [0.35, 0.75, 0.35] }}
            transition={{
              repeat: Infinity,
              duration: 5 + i * 0.6,
              delay: h.delay,
              ease: "easeInOut",
            }}
            className="absolute text-pink-300/70 drop-shadow-[0_0_12px_rgba(244,114,182,0.75)]"
          >
            <Heart style={{ width: h.size, height: h.size }} className="fill-pink-300/60" />
          </motion.div>
        ))}
      </div>

      {/* Center Cinematic Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center rounded-[2rem] border border-pink-200/20 bg-white/8 px-6 py-10 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-10 sm:py-14"
      >
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-pink-200/35 bg-gradient-to-br from-pink-400/35 to-purple-500/40 shadow-[0_0_28px_rgba(244,114,182,0.5)]"
        >
          <Stars className="h-7 w-7 text-pink-200" />
        </motion.div>

        <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-pink-200/90 uppercase">
          {universeConfig.coupleTitle}
        </p>

        <h1 className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl">
          {universeConfig.welcome.greeting}
        </h1>

        <p className="mt-4 max-w-md text-base leading-relaxed text-pink-100/95 sm:text-lg">
          {universeConfig.welcome.subtitle}
        </p>

        <p className="font-hand mt-3 text-2xl text-pink-200">
          {universeConfig.welcome.byline}
        </p>

        <motion.button
          type="button"
          onClick={handleEnter}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-8 inline-flex min-h-[54px] w-full max-w-xs cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-purple-500 px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_32px_rgba(236,72,153,0.45)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-offset-2 focus:ring-offset-[#2b1447]"
        >
          <Sparkles className="h-4 w-4" />
          <span>{universeConfig.welcome.ctaLabel}</span>
        </motion.button>

        <p className="mt-5 text-xs text-pink-200/70">
          Since {universeConfig.relationshipStartDisplay} ✨
        </p>
      </motion.div>
    </div>
  );
};
