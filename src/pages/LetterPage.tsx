import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Heart, RotateCcw } from "lucide-react";
import { apologyLetter } from "../data/letter";
import { useUniverseProgress } from "../context/UniverseContext";

export const LetterPage: React.FC = () => {
  const { markLetterOpened, sendVirtualHug } = useUniverseProgress();
  const [isOpen, setIsOpen] = useState(false);
  const [hugSent, setHugSent] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    markLetterOpened();
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="glass-card rounded-3xl p-5 text-center sm:p-7">
        <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
          <Mail className="h-3.5 w-3.5" />
          <span>Always Open For You</span>
        </div>
        <h1 className="font-display text-3xl font-bold text-purple-950 sm:text-4xl">
          {apologyLetter.pageTitle}
        </h1>
        <p className="mt-1 text-sm text-purple-900/75 sm:text-base">
          {apologyLetter.pageSubtitle}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="mx-auto max-w-md"
          >
            <button
              type="button"
              onClick={handleOpen}
              className="group relative flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[2rem] border-2 border-pink-200 bg-gradient-to-b from-pink-100 via-rose-50 to-white px-6 py-14 text-center shadow-[0_20px_55px_-20px_rgba(236,72,153,0.45)] transition hover:-translate-y-1"
            >
              {/* Decorative envelope V flap */}
              <svg
                viewBox="0 0 400 130"
                className="pointer-events-none absolute top-0 right-0 left-0 w-full text-pink-200/80"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 0 L200 110 L400 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>

              <motion.div
                animate={{ scale: [1, 1.09, 1] }}
                transition={{ repeat: Infinity, duration: 2.2 }}
                className="relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-purple-500 text-white shadow-lg"
              >
                <Heart className="h-7 w-7 fill-white" />
              </motion.div>

              <p className="font-hand text-3xl font-bold text-purple-950">
                For Silku ❤️
              </p>
              <p className="mt-2 text-sm font-medium text-pink-700">
                {apologyLetter.envelopePrompt}
              </p>
            </button>
          </motion.div>
        ) : (
          <motion.article
            key="letter-paper"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="relative rounded-[2rem] border border-pink-200 bg-[#fffdf9] p-6 shadow-[0_20px_60px_-20px_rgba(147,51,234,0.22)] sm:p-10"
          >
            <div className="mb-6 flex items-center justify-between border-b border-pink-100 pb-4">
              <h2 className="font-hand text-3xl font-bold text-pink-600 sm:text-4xl">
                {apologyLetter.salutation}
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full bg-pink-50 px-3 text-xs font-semibold text-purple-800 hover:bg-pink-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Fold Envelope</span>
              </button>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-purple-950/90 sm:text-[17px]">
              {apologyLetter.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="font-hand mt-8 text-3xl text-purple-950">
              <p>{apologyLetter.signOffLine1}</p>
              <p className="text-pink-600">{apologyLetter.signOffLine2}</p>
            </div>

            <div className="mt-8 rounded-2xl border border-purple-100 bg-purple-50/60 p-4 text-center">
              <p className="text-xs leading-relaxed text-purple-900/80 sm:text-sm">
                {apologyLetter.gentleNote}
              </p>
              <button
                type="button"
                onClick={() => {
                  sendVirtualHug();
                  setHugSent(true);
                }}
                className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2 text-xs font-semibold text-white shadow-xs sm:text-sm"
              >
                <span>{hugSent ? "Hug Sent 🤗❤️" : "Send a Gentle Hug 🤗"}</span>
              </button>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
};
