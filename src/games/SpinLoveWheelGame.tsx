import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, RotateCw } from "lucide-react";
import { loveWheelSlices, WheelSlice } from "../data/rewards";
import { memories } from "../data/memories";
import { useUniverseProgress } from "../context/UniverseContext";

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSlice(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
}

export const SpinLoveWheelGame: React.FC = () => {
  const { awardPoints, sendVirtualHug } = useUniverseProgress();
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [wonSlice, setWonSlice] = useState<WheelSlice | null>(null);
  const [wonMemoryIdx, setWonMemoryIdx] = useState(0);

  const sliceAngle = 360 / loveWheelSlices.length;

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setWonSlice(null);

    const chosenIdx = Math.floor(Math.random() * loveWheelSlices.length);
    // Slice center angle in SVG starts at chosenIdx * sliceAngle + sliceAngle/2 (clockwise from top 0deg)
    const sliceCenter = chosenIdx * sliceAngle + sliceAngle / 2;
    // To bring sliceCenter under top pointer (0 deg), final modulo 360 rotation = (360 - sliceCenter)
    const targetMod = (360 - sliceCenter + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const extraSpins = 5 * 360;
    const nextRotation = rotation + extraSpins + delta;

    setRotation(nextRotation);

    window.setTimeout(() => {
      const prize = loveWheelSlices[chosenIdx];
      setSpinning(false);
      setWonSlice(prize);
      if (prize.type === "memory") {
        setWonMemoryIdx(Math.floor(Math.random() * memories.length));
      }
      if (prize.type === "hug") {
        sendVirtualHug();
      }
      awardPoints(10, "love-wheel", 10);
    }, 3600);
  };

  const featuredMemory = memories[wonMemoryIdx] ?? memories[0];

  return (
    <div className="rounded-3xl border border-pink-200 bg-white/90 p-5 shadow-sm sm:p-7">
      <div className="mb-5 text-center">
        <h3 className="font-display text-2xl font-bold text-purple-950 sm:text-3xl">
          Spin the Love Wheel 🎡❤️
        </h3>
        <p className="mt-1 text-xs text-purple-800/80 sm:text-sm">
          Wheel ghumao aur dekho aaj Silku ke liye kaunsa pyaara surprise aata hai!
        </p>
      </div>

      <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-center">
        {/* Wheel */}
        <div className="relative flex flex-col items-center">
          {/* Pointer */}
          <div className="z-10 -mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-pink-600 text-white shadow-md">
            ▼
          </div>

          <div className="relative h-[270px] w-[270px] sm:h-[310px] sm:w-[310px]">
            <motion.svg
              viewBox="0 0 300 300"
              animate={{ rotate: rotation }}
              transition={{ duration: 3.5, ease: [0.15, 0.85, 0.25, 1] }}
              className="h-full w-full drop-shadow-[0_14px_30px_rgba(147,51,234,0.2)]"
            >
              <circle cx="150" cy="150" r="146" fill="#fff" stroke="#f472b6" strokeWidth="4" />
              {loveWheelSlices.map((slice, i) => {
                const start = i * sliceAngle;
                const end = start + sliceAngle;
                const midAngle = start + sliceAngle / 2;
                const textPos = polarToCartesian(150, 150, 92, midAngle);
                return (
                  <g key={slice.id}>
                    <path
                      d={describeSlice(150, 150, 142, start, end)}
                      fill={slice.color}
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />
                    <text
                      x={textPos.x}
                      y={textPos.y}
                      fill={slice.textColor}
                      fontSize="11.5"
                      fontWeight="700"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${midAngle - 90}, ${textPos.x}, ${textPos.y})`}
                    >
                      {slice.shortLabel}
                    </text>
                  </g>
                );
              })}
              <circle cx="150" cy="150" r="24" fill="#ec4899" stroke="#fff" strokeWidth="4" />
              <text
                x="150"
                y="152"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#fff"
                fontSize="14"
              >
                ❤️
              </text>
            </motion.svg>
          </div>

          <button
            type="button"
            disabled={spinning}
            onClick={handleSpin}
            className="mt-5 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RotateCw className={`h-4 w-4 ${spinning ? "animate-spin" : ""}`} />
            <span>{spinning ? "Spinning..." : "Spin the Wheel ❤️"}</span>
          </button>
        </div>

        {/* Result Card */}
        <div className="w-full max-w-md">
          {wonSlice ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-pink-200 bg-gradient-to-br from-pink-50 to-purple-50 p-5 text-center shadow-sm"
            >
              <Sparkles className="mx-auto mb-2 h-7 w-7 text-pink-500" />
              <p className="text-xs font-bold tracking-wide text-pink-600 uppercase">
                You Won
              </p>
              <h4 className="mt-1 font-display text-2xl font-bold text-purple-950">
                {wonSlice.rewardTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-purple-900/85">
                {wonSlice.rewardMessage}
              </p>

              {wonSlice.type === "memory" && (
                <div className="mx-auto mt-4 max-w-[210px] rounded-2xl border border-pink-100 bg-white p-2 shadow-sm">
                  <img
                    src={featuredMemory.src}
                    alt={featuredMemory.alt}
                    className="max-h-52 w-full rounded-xl object-contain"
                  />
                  <p className="font-hand mt-1 text-lg text-purple-950">
                    {featuredMemory.caption || featuredMemory.title}
                  </p>
                </div>
              )}

              <p className="mt-3 text-xs font-semibold text-purple-700">+10 Love Points ✨</p>
            </motion.div>
          ) : (
            <div className="rounded-3xl border border-dashed border-pink-200 bg-pink-50/40 p-6 text-center">
              <p className="font-display text-xl font-bold text-purple-950">
                Ready for a surprise? ✨
              </p>
              <p className="mt-1.5 text-sm text-purple-900/75">
                Possible gifts: Virtual hug, special compliment, surprise letter, favourite memory, date invitation, ya virtual bouquet!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
