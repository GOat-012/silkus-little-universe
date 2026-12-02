import React from "react";
import { NavLink, useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  Gamepad2,
  Images,
  Gift,
  Mail,
  BookOpen,
  Sparkles,
  Heart,
} from "lucide-react";
import { useUniverseProgress } from "../context/UniverseContext";
import { universeConfig } from "../data/config";

const mobileNavItems = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/arcade", label: "Games", icon: Gamepad2 },
  { to: "/memories", label: "Memories", icon: Images },
  { to: "/rewards", label: "Rewards", icon: Gift },
  { to: "/letter", label: "Letter", icon: Mail },
];

const desktopNavItems = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/arcade", label: "Arcade", icon: Gamepad2 },
  { to: "/memories", label: "Memories", icon: Images },
  { to: "/school-days", label: "School Days", icon: BookOpen },
  { to: "/rewards", label: "Rewards", icon: Gift },
  { to: "/letter", label: "Letter", icon: Mail },
];

export const DesktopTopNav: React.FC = () => {
  const { state } = useUniverseProgress();

  return (
    <header className="sticky top-0 z-40 border-b border-pink-100/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/home"
          className="flex items-center gap-2 text-left transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-purple-500 text-white shadow-sm">
            <Heart className="h-4 w-4 fill-white" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg font-bold tracking-tight text-purple-950">
              {universeConfig.projectName}
            </p>
            <p className="text-[11px] font-medium text-pink-600">
              {universeConfig.partnerName} ❤️ {universeConfig.herName}
            </p>
          </div>
        </Link>

        {/* Desktop links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {desktopNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-sm"
                      : "text-purple-900/80 hover:bg-pink-50 hover:text-pink-700"
                  }`
                }
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Love Points & Quick Finale Pill */}
        <div className="flex items-center gap-2">
          <Link
            to="/rewards"
            className="flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50/90 px-3 py-1.5 text-xs font-semibold text-pink-700 shadow-xs transition hover:bg-pink-100"
            title="Love Points"
          >
            <Sparkles className="h-3.5 w-3.5 text-pink-500" />
            <span>{state.points} pts</span>
          </Link>
          <Link
            to="/surprise"
            className="hidden rounded-full bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-800 transition hover:bg-purple-200 sm:inline-flex"
          >
            Surprise ✨
          </Link>
        </div>
      </div>
    </header>
  );
};

export const MobileBottomNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav
      aria-label="Mobile Navigation"
      className="pb-safe-nav fixed right-0 bottom-0 left-0 z-40 border-t border-pink-100 bg-white/92 px-2 pt-1.5 shadow-[0_-6px_24px_rgba(147,51,234,0.08)] backdrop-blur-lg lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const active =
            location.pathname === item.to ||
            (item.to !== "/home" && location.pathname.startsWith(item.to));
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] font-semibold transition-colors ${
                active ? "text-pink-600" : "text-purple-900/65 hover:text-purple-900"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobileBottomActivePill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-b from-pink-100/90 to-purple-100/70"
                />
              )}
              <Icon className={`h-5 w-5 ${active ? "scale-105 text-pink-600" : ""}`} />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
