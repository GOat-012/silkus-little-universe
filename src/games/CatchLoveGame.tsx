import React, { useEffect, useRef, useState } from "react";
import { Heart, Play, RotateCcw, Sparkles } from "lucide-react";
import { useUniverseProgress } from "../context/UniverseContext";

interface FallingHeart {
  id: number;
  x: number; // percentage 8..92
  y: number; // percentage -8..105
  speed: number; // pct per second
  isGolden: boolean;
  size: number;
}

const GAME_DURATION = 30;

export const CatchLoveGame: React.FC = () => {
  const { awardPoints } = useUniverseProgress();
  const [status, setStatus] = useState<"idle" | "playing" | "ended">("idle");
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [basketX, setBasketX] = useState(50);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);

  const areaRef = useRef<HTMLDivElement | null>(null);
  const basketXRef = useRef(50);
  const scoreRef = useRef(0);
  const nextIdRef = useRef(1);
  const statusRef = useRef<"idle" | "playing" | "ended">("idle");

  useEffect(() => {
    basketXRef.current = basketX;
  }, [basketX]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  const startGame = () => {
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setHearts([]);
    setBasketX(50);
    basketXRef.current = 50;
    setStatus("playing");
  };

  // Timer countdown
  useEffect(() => {
    if (status !== "playing") return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setStatus("ended");
          awardPoints(Math.max(10, Math.min(40, scoreRef.current + 10)), "catch-love", scoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [status, awardPoints]);

  // Spawn & animation loop
  useEffect(() => {
    if (status !== "playing") return;
    let rafId = 0;
    let lastTime = performance.now();
    let spawnAccumulator = 0;

    const tick = (now: number) => {
      if (statusRef.current !== "playing") return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      spawnAccumulator += dt;

      const spawned: FallingHeart[] = [];
      if (spawnAccumulator >= 0.48) {
        spawnAccumulator = 0;
        const isGolden = Math.random() < 0.18;
        spawned.push({
          id: nextIdRef.current++,
          x: 8 + Math.random() * 84,
          y: -5,
          speed: 28 + Math.random() * 20,
          isGolden,
          size: isGolden ? 30 : 26,
        });
      }

      setHearts((prev) => {
        const updated: FallingHeart[] = [];
        let gained = 0;

        for (const h of [...prev, ...spawned]) {
          const nextY = h.y + h.speed * dt;
          // Catch zone near bottom (y: 79..93) and horizontal distance <= 13%
          const caughtByBasket =
            nextY >= 79 && nextY <= 93 && Math.abs(h.x - basketXRef.current) <= 13;

          if (caughtByBasket) {
            gained += h.isGolden ? 3 : 1;
            continue;
          }
          // Missed hearts simply disappear without any penalty
          if (nextY > 104) {
            continue;
          }
          updated.push({ ...h, y: nextY });
        }

        if (gained > 0) {
          scoreRef.current += gained;
          setScore(scoreRef.current);
        }
        return updated;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [status]);

  // Pointer/Touch movement inside playfield
  const updateBasketFromClientX = (clientX: number) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, pct));
    setBasketX(clamped);
    basketXRef.current = clamped;
  };

  // Direct tap on falling heart also catches it!
  const handleCatchHeartTap = (heart: FallingHeart) => {
    if (status !== "playing") return;
    setHearts((prev) => prev.filter((h) => h.id !== heart.id));
    scoreRef.current += heart.isGolden ? 3 : 1;
    setScore(scoreRef.current);
  };

  return (
    <div className="rounded-3xl border border-pink-200 bg-white/90 p-4 shadow-sm sm:p-6">
      {/* HUD */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl font-bold text-purple-950">
            Catch the Love ❤️
          </h3>
          <p className="text-xs text-purple-800/75">
            Slide anywhere or tap falling hearts — missed hearts par koi penalty nahi hai!
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-pink-100 px-3.5 py-1.5 text-sm font-bold text-pink-700">
            ❤️ {score}
          </span>
          <span className="rounded-full bg-purple-100 px-3.5 py-1.5 text-sm font-bold text-purple-800">
            ⏱ {timeLeft}s
          </span>
        </div>
      </div>

      {/* Playfield */}
      <div
        ref={areaRef}
        onPointerDown={(e) => {
          if (status === "playing") updateBasketFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (status === "playing" && (e.buttons > 0 || e.pointerType === "mouse" || e.pointerType === "touch")) {
            updateBasketFromClientX(e.clientX);
          }
        }}
        style={{ touchAction: "none" }}
        className="relative h-[360px] w-full overflow-hidden rounded-3xl border border-pink-200/80 bg-gradient-to-b from-[#fff5fa] via-[#fdf2f8] to-[#f3e8ff] select-none sm:h-[400px]"
      >
        {status === "idle" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/60 p-6 text-center backdrop-blur-xs">
            <Heart className="mb-3 h-12 w-12 fill-pink-500 text-pink-500" />
            <p className="font-display text-2xl font-bold text-purple-950">
              30 Seconds of Pure Love!
            </p>
            <p className="mt-1 max-w-sm text-sm text-purple-900/80">
              Pink heart = +1, Golden sparkle heart = +3. Touch slide karo ya seedhe hearts par tap karo!
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-7 py-3 text-sm font-semibold text-white shadow-md"
            >
              <Play className="h-4 w-4 fill-white" />
              <span>Start Catching ❤️</span>
            </button>
          </div>
        )}

        {status === "ended" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/80 p-6 text-center backdrop-blur-sm">
            <Sparkles className="mb-2 h-10 w-10 text-pink-500" />
            <h4 className="font-display text-3xl font-bold text-purple-950">
              Yay Silku! 🎉
            </h4>
            <p className="mt-1 text-lg font-bold text-pink-600">
              You caught {score} love points!
            </p>
            <p className="mt-1 text-sm text-purple-900/80">
              Itna saara pyaar sirf 30 seconds mein! 🥰
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-5 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Play Again</span>
            </button>
          </div>
        )}

        {/* Falling hearts */}
        {hearts.map((h) => (
          <button
            key={h.id}
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation();
              handleCatchHeartTap(h);
            }}
            style={{
              left: `${h.x}%`,
              top: `${h.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            aria-label="Catch heart"
            className="absolute flex h-11 w-11 cursor-pointer items-center justify-center"
          >
            <Heart
              style={{ width: h.size, height: h.size }}
              className={
                h.isGolden
                  ? "fill-amber-400 text-amber-500 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]"
                  : "fill-pink-500 text-rose-500 drop-shadow-xs"
              }
            />
          </button>
        ))}

        {/* Catcher Basket */}
        <div
          style={{ left: `${basketX}%` }}
          className="pointer-events-none absolute bottom-4 flex h-11 w-24 -translate-x-1/2 items-center justify-center rounded-full border-2 border-pink-400 bg-white/90 text-xs font-bold text-pink-600 shadow-md"
        >
          Silku 💖
        </div>
      </div>

      {/* Accessible left/right nudge buttons for small screens */}
      <div className="mt-3 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setBasketX((x) => Math.max(8, x - 12))}
          className="min-h-[44px] flex-1 cursor-pointer rounded-2xl border border-pink-200 bg-pink-50/70 text-sm font-semibold text-purple-900 active:bg-pink-100"
        >
          ◀ Move Left
        </button>
        <button
          type="button"
          onClick={startGame}
          className="min-h-[44px] cursor-pointer rounded-2xl border border-purple-200 bg-purple-50 px-4 text-sm font-semibold text-purple-800"
        >
          Restart
        </button>
        <button
          type="button"
          onClick={() => setBasketX((x) => Math.min(92, x + 12))}
          className="min-h-[44px] flex-1 cursor-pointer rounded-2xl border border-pink-200 bg-pink-50/70 text-sm font-semibold text-purple-900 active:bg-pink-100"
        >
          Move Right ▶
        </button>
      </div>
    </div>
  );
};
