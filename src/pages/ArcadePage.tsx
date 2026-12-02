import React, { useState } from "react";
import {
  Heart,
  Camera,
  HeartHandshake,
  Puzzle,
  Sparkles,
  Search,
  Disc3,
  CheckCircle2,
  Gamepad2,
} from "lucide-react";
import { KnowGautamGame } from "../games/KnowGautamGame";
import { GuessMemoryGame } from "../games/GuessMemoryGame";
import { CatchLoveGame } from "../games/CatchLoveGame";
import { SecretPuzzleGame } from "../games/SecretPuzzleGame";
import { HeartMemoryMatchGame } from "../games/HeartMemoryMatchGame";
import { HiddenHeartsGame } from "../games/HiddenHeartsGame";
import { SpinLoveWheelGame } from "../games/SpinLoveWheelGame";
import { useUniverseProgress } from "../context/UniverseContext";

const GAMES = [
  {
    id: "know-gautam",
    title: "How Well Do You Know Gautam?",
    shortTitle: "Love Quiz",
    icon: Heart,
    badge: "Quiz",
  },
  {
    id: "guess-memory",
    title: "Guess Our Memory",
    shortTitle: "Guess Memory",
    icon: Camera,
    badge: "Photos",
  },
  {
    id: "catch-love",
    title: "Catch the Love ❤️",
    shortTitle: "Catch Love",
    icon: HeartHandshake,
    badge: "30s Arcade",
  },
  {
    id: "secret-puzzle",
    title: "Our Secret Puzzle",
    shortTitle: "Photo Puzzle",
    icon: Puzzle,
    badge: "3×3 / 4×4",
  },
  {
    id: "heart-match",
    title: "Heart Memory Match",
    shortTitle: "Memory Match",
    icon: Sparkles,
    badge: "Cards",
  },
  {
    id: "hidden-hearts",
    title: "Find the Hidden Hearts",
    shortTitle: "Hidden Hearts",
    icon: Search,
    badge: "Seek",
  },
  {
    id: "love-wheel",
    title: "Spin the Love Wheel",
    shortTitle: "Love Wheel",
    icon: Disc3,
    badge: "Spin",
  },
] as const;

type GameId = (typeof GAMES)[number]["id"];

export const ArcadePage: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameId>("know-gautam");
  const { state } = useUniverseProgress();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>7 Playable Mini-Games</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-purple-950 sm:text-4xl">
              Our Love Arcade 🎮❤️
            </h1>
            <p className="mt-1 text-sm text-purple-900/75 sm:text-base">
              Haar-jeet ki koi tension nahi — har game sirf tumhari smile aur sweet points ke liye hai!
            </p>
          </div>
          <div className="rounded-2xl bg-purple-50 px-4 py-2.5 text-xs font-semibold text-purple-800">
            Completed: <span className="text-pink-600">{state.completedGames.length}/7</span> • Points:{" "}
            <span className="text-pink-600">{state.points}</span>
          </div>
        </div>

        {/* Game Selector Pills */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {GAMES.map((game) => {
            const Icon = game.icon;
            const active = activeGame === game.id;
            const done = state.completedGames.includes(game.id);
            return (
              <button
                key={game.id}
                type="button"
                onClick={() => setActiveGame(game.id)}
                className={`relative flex min-h-[64px] cursor-pointer flex-col items-start justify-between rounded-2xl border p-3 text-left transition ${
                  active
                    ? "border-pink-400 bg-gradient-to-br from-pink-500 to-purple-500 text-white shadow-md"
                    : "border-pink-100 bg-white/85 text-purple-950 hover:border-pink-300 hover:bg-pink-50/60"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon className="h-4 w-4 shrink-0" />
                  {done && (
                    <CheckCircle2
                      className={`h-4 w-4 ${active ? "text-white" : "text-emerald-500"}`}
                    />
                  )}
                </div>
                <span className="mt-2 text-xs leading-tight font-semibold">
                  {game.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Game Area */}
      <div>
        {activeGame === "know-gautam" && <KnowGautamGame />}
        {activeGame === "guess-memory" && <GuessMemoryGame />}
        {activeGame === "catch-love" && <CatchLoveGame />}
        {activeGame === "secret-puzzle" && <SecretPuzzleGame />}
        {activeGame === "heart-match" && <HeartMemoryMatchGame />}
        {activeGame === "hidden-hearts" && <HiddenHeartsGame />}
        {activeGame === "love-wheel" && <SpinLoveWheelGame />}
      </div>
    </div>
  );
};
