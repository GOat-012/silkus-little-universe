import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Gamepad2,
  Images,
  BookOpen,
  Gift,
  Mail,
  ArrowRight,
  Heart,
  Stars,
} from "lucide-react";
import { universeConfig } from "../data/config";
import { useUniverseProgress } from "../context/UniverseContext";
import { LiveRelationshipCounter } from "../components/LiveRelationshipCounter";

const cardIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  arcade: Gamepad2,
  memories: Images,
  "school-days": BookOpen,
  rewards: Gift,
  letter: Mail,
};

export const DashboardPage: React.FC = () => {
  const { state } = useUniverseProgress();

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-[2rem] border border-pink-200/60 bg-gradient-to-br from-pink-100/90 via-white/95 to-purple-100/85 p-6 shadow-[0_18px_50px_-18px_rgba(236,72,153,0.28)] sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-pink-300/25 blur-2xl"
        />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-white/80 px-3 py-1 text-xs font-semibold text-pink-600">
              <Heart className="h-3.5 w-3.5 fill-pink-500 text-pink-500" />
              <span>{universeConfig.coupleTitle}</span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl lg:text-5xl">
              {universeConfig.dashboard.heading}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-purple-900/80 sm:text-base">
              {universeConfig.dashboard.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/surprise"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
            >
              <Stars className="h-4 w-4" />
              <span>Final Surprise</span>
            </Link>
          </div>
        </div>

        {/* Mini progress strip */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-medium text-purple-900/80">
          <span className="rounded-full bg-white/85 px-3 py-1.5 shadow-2xs">
            ✨ Love Points: <strong className="text-pink-600">{state.points}</strong>
          </span>
          <span className="rounded-full bg-white/85 px-3 py-1.5 shadow-2xs">
            🎮 Games Played: <strong className="text-purple-700">{state.completedGames.length}/7</strong>
          </span>
          <span className="rounded-full bg-white/85 px-3 py-1.5 shadow-2xs">
            ❤️ Favourite Photos: <strong className="text-rose-600">{state.favouriteMemoryIds.length}</strong>
          </span>
          <Link
            to="/"
            className="ml-auto text-xs font-semibold text-pink-600 underline-offset-2 hover:underline"
          >
            Replay Intro ✨
          </Link>
        </div>
      </motion.section>

      {/* Live Relationship Duration Counter */}
      <LiveRelationshipCounter compact />

      {/* 5 Main Dashboard Section Cards */}
      <section aria-label="Explore Our Little Universe">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-purple-950 sm:text-3xl">
            Chalein explore karne? 🌸
          </h2>
          <span className="font-hand text-xl text-pink-600">Pick any piece ❤️</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {universeConfig.dashboard.cards.map((card, index) => {
            const Icon = cardIconMap[card.id] ?? Heart;
            const spanClass =
              index < 2
                ? "lg:col-span-3"
                : index === 4
                ? "sm:col-span-2 lg:col-span-2"
                : "lg:col-span-2";
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
                className={spanClass}
              >
                <Link
                  to={card.route}
                  className={`group flex h-full flex-col justify-between rounded-3xl border border-pink-200/70 bg-gradient-to-br ${card.accent} p-5 shadow-[0_10px_28px_-14px_rgba(147,51,234,0.2)] transition-all hover:border-pink-300 hover:shadow-[0_18px_38px_-14px_rgba(236,72,153,0.28)] sm:p-6`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-pink-600 shadow-xs transition-transform group-hover:scale-105">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-purple-800">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-purple-950">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-purple-900/80">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-pink-600">
                    <span>Open section</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
