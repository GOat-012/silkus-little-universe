import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gift,
  Flower2,
  Mail,
  Sparkles,
  CalendarHeart,
  Image as ImageIcon,
  Lock,
  Unlock,
  X,
  Stars,
} from "lucide-react";
import { unlockableRewards, UnlockableReward } from "../data/rewards";
import { memories } from "../data/memories";
import { useUniverseProgress } from "../context/UniverseContext";

const iconMap = {
  flower: Flower2,
  mail: Mail,
  sparkles: Sparkles,
  calendar: CalendarHeart,
  image: ImageIcon,
};

export const RewardsPage: React.FC = () => {
  const { state, claimReward } = useUniverseProgress();
  const [openReward, setOpenReward] = useState<UnlockableReward | null>(null);

  const handleOpenReward = (reward: UnlockableReward) => {
    claimReward(reward.id);
    setOpenReward(reward);
  };

  const specialPhoto = openReward?.featuredMemoryId
    ? memories.find((m) => m.id === openReward.featuredMemoryId) ?? memories[0]
    : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
              <Gift className="h-3.5 w-3.5" />
              <span>Sweet &amp; Optional Surprises</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-purple-950 sm:text-4xl">
              Surprise &amp; Rewards 🎁❤️
            </h1>
            <p className="mt-1 text-sm text-purple-900/75 sm:text-base">
              Games khelne se Love Points milte hain — aur unse ye chhote surprises unlock hote hain!
            </p>
          </div>

          <div className="flex flex-col items-start rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-3 text-white shadow-sm sm:items-end">
            <span className="text-[11px] font-semibold uppercase opacity-90">
              Silku&apos;s Love Points
            </span>
            <span className="font-display text-3xl font-bold">{state.points} pts</span>
          </div>
        </div>

        {/* Always-open apology letter reminder */}
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-pink-200 bg-pink-50/75 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-sm text-purple-950">
            <Mail className="h-5 w-5 shrink-0 text-pink-600" />
            <span>
              <strong>Apology Letter</strong> kisi points par locked nahi hai — woh hamesha tumhare liye open hai ❤️
            </span>
          </div>
          <Link
            to="/letter"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-pink-700 shadow-2xs hover:bg-pink-100"
          >
            <span>Read Letter</span>
          </Link>
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {unlockableRewards.map((reward) => {
          const Icon = iconMap[reward.icon];
          const unlocked = state.points >= reward.pointsRequired;
          const claimed = state.unlockedRewardIds.includes(reward.id);

          return (
            <div
              key={reward.id}
              className={`flex flex-col justify-between rounded-3xl border p-5 transition ${
                unlocked
                  ? "border-pink-200 bg-white/95 shadow-sm"
                  : "border-purple-100 bg-white/65 opacity-90"
              }`}
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      unlocked ? "bg-pink-100 text-pink-600" : "bg-purple-100 text-purple-500"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      unlocked
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {unlocked ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                    <span>
                      {unlocked
                        ? claimed
                          ? "Opened"
                          : "Unlocked!"
                        : `${reward.pointsRequired} pts`}
                    </span>
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold text-purple-950">
                  {reward.title}
                </h2>
                <p className="mt-1 text-sm text-purple-900/75">{reward.subtitle}</p>
              </div>

              <div className="mt-5">
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => handleOpenReward(reward)}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white shadow-xs"
                  >
                    <span>Open Surprise ✨</span>
                  </button>
                ) : (
                  <div className="space-y-2">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-purple-100">
                      <div
                        className="h-full rounded-full bg-pink-400"
                        style={{
                          width: `${Math.min(100, (state.points / reward.pointsRequired) * 100)}%`,
                        }}
                      />
                    </div>
                    <p className="text-center text-xs font-medium text-purple-800/75">
                      {Math.max(0, reward.pointsRequired - state.points)} more points in{" "}
                      <Link to="/arcade" className="font-semibold text-pink-600 underline">
                        Arcade
                      </Link>
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Final Cinematic Ending CTA */}
      <div className="rounded-3xl border border-pink-200 bg-gradient-to-r from-pink-100/90 via-white to-purple-100/90 p-6 text-center shadow-sm sm:p-8">
        <Stars className="mx-auto mb-2 h-8 w-8 text-pink-500" />
        <h2 className="font-display text-3xl font-bold text-purple-950">
          Final Cinematic Surprise ✨
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-purple-900/80">
          Sabse khaas surprise kisi points ka wait nahi karta — chalein dekhne?
        </p>
        <Link
          to="/surprise"
          className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105"
        >
          <span>Open Final Surprise ❤️</span>
        </Link>
      </div>

      {/* Reward Modal */}
      <AnimatePresence>
        {openReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-purple-950/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 12 }}
              className="relative w-full max-w-md rounded-3xl border border-pink-200 bg-white p-6 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setOpenReward(null)}
                aria-label="Close reward"
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-pink-50 text-purple-900"
              >
                <X className="h-4 w-4" />
              </button>

              {openReward.icon === "flower" && (
                <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-pink-50 text-4xl">
                  💐
                </div>
              )}

              <h3 className="font-display text-3xl font-bold text-purple-950">
                {openReward.revealTitle}
              </h3>

              {specialPhoto && (
                <div className="mx-auto mt-4 max-w-[230px] rounded-2xl border border-pink-100 bg-pink-50/40 p-2">
                  <img
                    src={specialPhoto.src}
                    alt={specialPhoto.alt}
                    className="max-h-56 w-full rounded-xl object-contain"
                  />
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-purple-900/85">
                {openReward.revealMessage}
              </p>

              <button
                type="button"
                onClick={() => setOpenReward(null)}
                className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2 text-sm font-semibold text-white"
              >
                Aww, Thank You ❤️
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
