import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
  Star,
  Calendar,
  Images,
  Sparkles,
} from "lucide-react";
import { memories, Memory } from "../data/memories";
import { universeConfig } from "../data/config";
import { useUniverseProgress } from "../context/UniverseContext";

export const MemoriesPage: React.FC = () => {
  const { state, toggleFavouriteMemory, setSelectedSpecialMemory } = useUniverseProgress();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredMemories = useMemo(() => {
    if (activeCategory === "all") return memories;
    if (activeCategory === "favourites-user") {
      return memories.filter((m) => state.favouriteMemoryIds.includes(m.id));
    }
    return memories.filter((m) => m.category === activeCategory);
  }, [activeCategory, state.favouriteMemoryIds]);

  const activePhoto: Memory | null =
    selectedIndex !== null && filteredMemories[selectedIndex]
      ? filteredMemories[selectedIndex]
      : null;

  const goPrev = () => {
    if (selectedIndex === null || filteredMemories.length === 0) return;
    setSelectedIndex((selectedIndex - 1 + filteredMemories.length) % filteredMemories.length);
  };

  const goNext = () => {
    if (selectedIndex === null || filteredMemories.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % filteredMemories.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredMemories.length) % filteredMemories.length
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredMemories.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, filteredMemories.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (delta > 50) goPrev();
    if (delta < -50) goNext();
    touchStartX.current = null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
              <Images className="h-3.5 w-3.5" />
              <span>27 Real Photographs</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-purple-950 sm:text-4xl">
              Our Beautiful Memories 📸
            </h1>
            <p className="mt-1 text-sm text-purple-900/75 sm:text-base">
              Har tasveer ek chhota sa ehsaas hai — tap karke fullscreen dekho ya ❤️ dabakar favourite mark karo.
            </p>
          </div>
          <div className="rounded-2xl bg-purple-50/90 px-4 py-2.5 text-xs font-medium text-purple-800">
            ❤️ Favourites marked:{" "}
            <strong className="text-pink-600">{state.favouriteMemoryIds.length}</strong> / {memories.length}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {universeConfig.memoryCategories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSelectedIndex(null);
                }}
                className={`min-h-[40px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm"
                    : "border border-pink-200 bg-white/85 text-purple-900/80 hover:bg-pink-50"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty state when custom category or favourites has no tagged photos yet */}
      {filteredMemories.length === 0 ? (
        <div className="glass-card rounded-3xl p-8 text-center">
          <Sparkles className="mx-auto mb-3 h-8 w-8 text-pink-400" />
          <h2 className="font-display text-2xl font-bold text-purple-950">
            {activeCategory === "favourites-user"
              ? "Abhi koi photo favourite mark nahi hui hai ❤️"
              : "Is category mein abhi photos tag nahi hui hain ✨"}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-purple-900/75">
            {activeCategory === "favourites-user"
              ? "Kisi bhi photo par ❤️ button dabao aur woh yahan Silku's Favourites mein dikhegi!"
              : "Gautam jab chahe src/data/memories.ts mein real categories aur captions assign kar sakta hai. Tab tak saari 27 photos 'All Memories' mein dekh sakte hain."}
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
          >
            View All 27 Memories ❤️
          </button>
        </div>
      ) : (
        /* Scrapbook Polaroid Masonry Layout */
        <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {filteredMemories.map((photo, idx) => {
            const isFav = state.favouriteMemoryIds.includes(photo.id);
            const isSpecial = state.selectedSpecialMemoryId === photo.id;
            const tiltClass =
              idx % 3 === 0 ? "hover:-rotate-1" : idx % 3 === 1 ? "hover:rotate-1" : "hover:-rotate-0.5";

            return (
              <motion.article
                key={photo.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35 }}
                className={`break-inside-avoid rounded-2xl border border-pink-100 bg-white p-3 pb-4 shadow-[0_10px_28px_-12px_rgba(147,51,234,0.18)] transition-transform duration-300 ${tiltClass}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-xl bg-pink-50/60 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  aria-label={`Open ${photo.title} fullscreen`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {isSpecial && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-purple-600/90 px-2.5 py-1 text-[11px] font-semibold text-white shadow">
                      <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
                      My Favourite
                    </span>
                  )}
                </button>

                <div className="mt-3 flex items-start justify-between gap-2 px-1">
                  <div className="min-w-0">
                    <p className="font-hand text-xl leading-snug font-semibold text-purple-950">
                      {photo.caption || photo.title}
                    </p>
                    {photo.date && (
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-purple-700/70">
                        <Calendar className="h-3 w-3" />
                        <span>{photo.date}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFavouriteMemory(photo.id)}
                    aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
                    className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition ${
                      isFav
                        ? "bg-pink-100 text-pink-600"
                        : "bg-purple-50 text-purple-400 hover:bg-pink-50 hover:text-pink-500"
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isFav ? "fill-pink-500 text-pink-500" : ""}`} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#160a24]/92 p-3 text-white backdrop-blur-md sm:p-6"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs font-medium text-pink-200/90 sm:text-sm">
                {selectedIndex + 1} / {filteredMemories.length}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleFavouriteMemory(activePhoto.id)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      state.favouriteMemoryIds.includes(activePhoto.id)
                        ? "fill-pink-400 text-pink-400"
                        : ""
                    }`}
                  />
                  <span>
                    {state.favouriteMemoryIds.includes(activePhoto.id) ? "Favourited" : "Favourite"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close viewer"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image Display + Prev/Next */}
            <div className="relative my-3 flex flex-1 items-center justify-center overflow-hidden">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/65 sm:left-3"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <motion.img
                key={activePhoto.id}
                initial={{ opacity: 0.4, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70dvh] max-w-full rounded-2xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-1 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/65 sm:right-3"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Caption & Special Memory Action */}
            <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 text-center backdrop-blur-sm sm:flex-row sm:justify-between sm:text-left">
              <div>
                <p className="font-hand text-2xl text-pink-100">
                  {activePhoto.caption || activePhoto.title}
                </p>
                <p className="text-xs text-pink-200/75">
                  {activePhoto.date
                    ? `Date: ${activePhoto.date}`
                    : "Swipe left/right on mobile or use arrow keys on desktop"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSpecialMemory(activePhoto.id)}
                className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  state.selectedSpecialMemoryId === activePhoto.id
                    ? "bg-pink-500 text-white"
                    : "bg-white text-purple-950 hover:bg-pink-100"
                }`}
              >
                <Star className="h-3.5 w-3.5 fill-current" />
                <span>
                  {state.selectedSpecialMemoryId === activePhoto.id
                    ? "Silku's #1 Pick ❤️"
                    : "Set as Favourite Pick"}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
