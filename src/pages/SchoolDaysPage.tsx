import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Mail,
  Sparkles,
  Heart,
  Pencil,
  Send,
  Camera,
  CheckCircle2,
} from "lucide-react";
import { schoolDiaryChapters, schoolDiaryConfig } from "../data/schoolDiary";
import { schoolDiaryQuiz } from "../data/quiz";
import { memories } from "../data/memories";

export const SchoolDaysPage: React.FC = () => {
  const navigate = useNavigate();
  const [diaryOpen, setDiaryOpen] = useState(false);
  const [pageIdx, setPageIdx] = useState(0);
  const [openedNotes, setOpenedNotes] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [promiseRevealed, setPromiseRevealed] = useState(false);

  const chapter = schoolDiaryChapters[pageIdx];
  const chapterPhotos = chapter.featuredMemoryIds
    .map((id) => memories.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const toggleNote = (id: string) => {
    setOpenedNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderDoodle = (type: typeof chapter.doodleType) => {
    switch (type) {
      case "notebook":
        return <BookOpen className="h-6 w-6 text-pink-500" />;
      case "pencil":
        return <Pencil className="h-6 w-6 text-purple-500" />;
      case "polaroid":
        return <Camera className="h-6 w-6 text-pink-500" />;
      case "paperplane":
        return <Send className="h-6 w-6 text-purple-500" />;
      case "stars":
        return <Sparkles className="h-6 w-6 text-pink-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-3xl p-5 sm:p-7">
        <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-800">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Old School Diary &amp; Scrapbook</span>
        </div>
        <h1 className="font-display text-3xl font-bold text-purple-950 sm:text-4xl">
          {schoolDiaryConfig.title}
        </h1>
        <p className="mt-1 text-sm text-purple-900/80 sm:text-base">
          {schoolDiaryConfig.subtitle}
        </p>
      </div>

      {/* Animated Diary Cover or Open Notebook */}
      {!diaryOpen ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-lg rounded-[2rem] border-2 border-pink-200 bg-gradient-to-br from-purple-900 via-[#4d2063] to-pink-800 p-7 text-center text-white shadow-[0_24px_60px_-18px_rgba(88,28,135,0.5)] sm:p-10"
        >
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-200/30 bg-white/10">
            <BookOpen className="h-8 w-8 text-pink-200" />
          </div>
          <p className="text-xs font-semibold tracking-[0.2em] text-pink-200 uppercase">
            25 January 2018 — Diary
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold">
            Silku &amp; Gautam&apos;s School Diary
          </h2>
          <p className="font-hand mt-2 text-2xl text-pink-200">
            &ldquo;5 chhote chapters, purani yaadein aur ek pyaara promise...&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setDiaryOpen(true)}
            className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-105"
          >
            <Sparkles className="h-4 w-4" />
            <span>Open Our School Diary 📖</span>
          </button>
        </motion.div>
      ) : (
        <div className="space-y-6">
          {/* Chapter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {schoolDiaryChapters.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setPageIdx(idx)}
                className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  idx === pageIdx
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-xs"
                    : "border border-pink-200 bg-white/85 text-purple-900 hover:bg-pink-50"
                }`}
              >
                Chapter {idx + 1}
              </button>
            ))}
          </div>

          {/* Vintage Notebook Page */}
          <AnimatePresence mode="wait">
            <motion.article
              key={chapter.id}
              initial={{ opacity: 0, rotateY: -6, x: 18 }}
              animate={{ opacity: 1, rotateY: 0, x: 0 }}
              exit={{ opacity: 0, rotateY: 6, x: -18 }}
              transition={{ duration: 0.32 }}
              className="diary-paper relative overflow-hidden rounded-3xl border border-pink-200/80 py-6 pr-5 pl-9 shadow-[0_18px_45px_-20px_rgba(107,33,168,0.28)] sm:py-8 sm:pr-8 sm:pl-14"
            >
              {/* Chapter header */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.16em] text-pink-600 uppercase">
                    {chapter.chapterLabel}
                  </p>
                  <h2 className="font-display mt-1 text-2xl font-bold text-purple-950 sm:text-3xl">
                    {chapter.title}
                  </h2>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-pink-200/80 bg-white/90 shadow-2xs">
                  {renderDoodle(chapter.doodleType)}
                </span>
              </div>

              {/* Lead quote in handwritten style */}
              {chapter.leadQuote && (
                <blockquote className="font-hand mt-4 rounded-2xl border border-pink-200/70 bg-pink-50/75 px-4 py-3 text-2xl leading-snug text-purple-950 sm:text-[26px]">
                  &ldquo;{chapter.leadQuote}&rdquo;
                </blockquote>
              )}

              {/* Paragraphs */}
              <div className="mt-4 space-y-3 text-sm leading-8 text-purple-950/90 sm:text-base">
                {chapter.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {/* Polaroid photos in scrapbook */}
              {chapterPhotos.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {chapterPhotos.map((photo, pIdx) => (
                    <div
                      key={photo.id}
                      className={`rounded-2xl border border-pink-100 bg-white p-2 pb-3 shadow-sm ${
                        pIdx % 2 === 0 ? "-rotate-1" : "rotate-1"
                      }`}
                    >
                      <div
                        className="overflow-hidden rounded-xl bg-pink-50"
                        style={{ aspectRatio: `${photo.width} / ${photo.height}`, maxHeight: "180px" }}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <p className="font-hand mt-1.5 text-center text-base text-purple-950">
                        {photo.caption || photo.title}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Hidden Love Note Envelope */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => toggleNote(chapter.id)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border border-pink-200 bg-white/95 px-4 py-2 text-xs font-semibold text-pink-700 shadow-xs transition hover:bg-pink-50 sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  <span>{chapter.hiddenNote.envelopeLabel}</span>
                </button>

                <AnimatePresence>
                  {openedNotes[chapter.id] && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="font-hand mt-3 rounded-2xl border border-purple-200 bg-purple-50/85 p-4 text-xl text-purple-950">
                        {chapter.hiddenNote.message}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Prev / Next Diary Page Controls */}
              <div className="mt-7 flex items-center justify-between gap-3 border-t border-pink-200/70 pt-4">
                <button
                  type="button"
                  disabled={pageIdx === 0}
                  onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-pink-200 bg-white px-4 text-xs font-semibold text-purple-900 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev Page</span>
                </button>

                <span className="text-xs font-semibold text-purple-800/75">
                  Page {pageIdx + 1} / {schoolDiaryChapters.length}
                </span>

                <button
                  type="button"
                  disabled={pageIdx === schoolDiaryChapters.length - 1}
                  onClick={() =>
                    setPageIdx((i) => Math.min(schoolDiaryChapters.length - 1, i + 1))
                  }
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-4 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
                >
                  <span>Next Page</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* School-Themed Mini Quiz */}
          <section className="glass-card rounded-3xl p-5 sm:p-7">
            <h3 className="font-display text-2xl font-bold text-purple-950">
              School Memories Mini-Quiz ✏️
            </h3>
            <p className="mt-1 text-xs text-purple-900/75 sm:text-sm">
              Bas 3 chhote-chhote sawaal school ke dinon ki yaad mein:
            </p>

            <div className="mt-4 space-y-4">
              {schoolDiaryQuiz.map((q) => {
                const chosen = quizAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-pink-100 bg-white/85 p-4"
                  >
                    <p className="text-sm font-semibold text-purple-950">{q.question}</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {q.options.map((opt, idx) => {
                        const isPicked = chosen === idx;
                        const isRight = idx === q.correctIndex;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                              isPicked
                                ? isRight
                                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                                  : "border-rose-300 bg-rose-50 text-rose-900"
                                : "border-pink-200 bg-pink-50/40 text-purple-950 hover:bg-pink-50"
                            }`}
                          >
                            {isPicked && isRight && <CheckCircle2 className="h-3.5 w-3.5" />}
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && (
                      <p className="mt-2 text-xs font-medium text-pink-700">{q.note}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Emotional Ending Promise + Date Invite Redirect */}
          <section className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-100/85 via-white to-purple-100/85 p-6 text-center shadow-sm sm:p-8">
            <Heart className="mx-auto mb-3 h-9 w-9 fill-pink-500 text-pink-500" />

            <button
              type="button"
              onClick={() => setPromiseRevealed(true)}
              className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105"
            >
              <span>{schoolDiaryConfig.finalButtonLabel}</span>
            </button>

            <AnimatePresence>
              {promiseRevealed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mx-auto mt-5 max-w-xl rounded-2xl border border-pink-200 bg-white/95 p-5 shadow-xs"
                >
                  {schoolDiaryConfig.finalRevealLines.map((line, i) => (
                    <p
                      key={i}
                      className="font-hand text-2xl leading-relaxed text-purple-950"
                    >
                      {line}
                    </p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => navigate("/surprise?openDate=true")}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-pink-300 bg-white px-6 py-2.5 text-sm font-semibold text-pink-700 shadow-xs transition hover:bg-pink-50"
              >
                <Sparkles className="h-4 w-4" />
                <span>{schoolDiaryConfig.nextMemoriesButtonLabel}</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
