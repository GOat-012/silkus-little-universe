import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Shuffle, Sparkles, Check } from "lucide-react";
import { memories } from "../data/memories";
import { universeConfig } from "../data/config";
import { useUniverseProgress } from "../context/UniverseContext";

function createSolvableBoard(size: number): number[] {
  const total = size * size;
  const board = Array.from({ length: total }, (_, i) => i);
  let emptyIdx = total - 1;
  let lastMoved = -1;
  const steps = size === 3 ? 90 : 180;

  for (let s = 0; s < steps; s++) {
    const r = Math.floor(emptyIdx / size);
    const c = emptyIdx % size;
    const neighbors: number[] = [];
    if (r > 0) neighbors.push(emptyIdx - size);
    if (r < size - 1) neighbors.push(emptyIdx + size);
    if (c > 0) neighbors.push(emptyIdx - 1);
    if (c < size - 1) neighbors.push(emptyIdx + 1);

    const choices = neighbors.filter((n) => n !== lastMoved);
    const pick = choices[Math.floor(Math.random() * choices.length)] ?? neighbors[0];
    board[emptyIdx] = board[pick];
    board[pick] = total - 1;
    lastMoved = emptyIdx;
    emptyIdx = pick;
  }

  // Ensure it didn't randomly return to solved
  if (board.every((v, idx) => v === idx)) {
    const swapIdx = total - 2;
    board[total - 1] = board[swapIdx];
    board[swapIdx] = total - 1;
  }
  return board;
}

function isSolved(board: number[]): boolean {
  return board.every((v, idx) => v === idx);
}

export const SecretPuzzleGame: React.FC = () => {
  const { awardPoints } = useUniverseProgress();
  const selectablePhotos = useMemo(() => {
    const ids = new Set<string>(universeConfig.puzzleSelectableMemoryIds);
    const filtered = memories.filter((m) => ids.has(m.id));
    return filtered.length > 0 ? filtered : memories.slice(0, 6);
  }, []);

  const [photoId, setPhotoId] = useState(
    selectablePhotos.find((m) => m.id === "memory-08")?.id ?? selectablePhotos[0].id
  );
  const [gridSize, setGridSize] = useState<3 | 4>(3);
  const [board, setBoard] = useState<number[]>(() => createSolvableBoard(3));
  const [moves, setMoves] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [won, setWon] = useState(false);
  const dragStart = useRef<{ x: number; y: number; index: number } | null>(null);

  const activePhoto = memories.find((m) => m.id === photoId) ?? memories[0];
  const emptyValue = gridSize * gridSize - 1;

  const resetPuzzle = (nextSize: 3 | 4 = gridSize) => {
    setGridSize(nextSize);
    setBoard(createSolvableBoard(nextSize));
    setMoves(0);
    setWon(false);
  };

  const tryMoveTile = (tileIndex: number) => {
    if (won) return;
    const emptyIdx = board.indexOf(emptyValue);
    const r1 = Math.floor(tileIndex / gridSize);
    const c1 = tileIndex % gridSize;
    const r2 = Math.floor(emptyIdx / gridSize);
    const c2 = emptyIdx % gridSize;

    const isAdjacent = Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
    if (!isAdjacent) return;

    const next = [...board];
    next[emptyIdx] = next[tileIndex];
    next[tileIndex] = emptyValue;
    setBoard(next);
    setMoves((m) => m + 1);

    if (isSolved(next)) {
      setWon(true);
      awardPoints(gridSize === 3 ? 25 : 35, "secret-puzzle", moves + 1);
    }
  };

  const handleTilePointerDown = (e: React.PointerEvent, index: number) => {
    dragStart.current = { x: e.clientX, y: e.clientY, index };
  };

  const handleTilePointerUp = (e: React.PointerEvent, index: number) => {
    const start = dragStart.current;
    dragStart.current = null;
    if (!start) {
      tryMoveTile(index);
      return;
    }
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const dist = Math.hypot(dx, dy);

    // If tap (small movement) or dragged towards empty slot, slide tile
    if (dist < 14) {
      tryMoveTile(index);
      return;
    }

    const emptyIdx = board.indexOf(emptyValue);
    const r1 = Math.floor(start.index / gridSize);
    const c1 = start.index % gridSize;
    const r2 = Math.floor(emptyIdx / gridSize);
    const c2 = emptyIdx % gridSize;

    if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return;

    const wantsRight = dx > 16 && c2 === c1 + 1;
    const wantsLeft = dx < -16 && c2 === c1 - 1;
    const wantsDown = dy > 16 && r2 === r1 + 1;
    const wantsUp = dy < -16 && r2 === r1 - 1;

    if (wantsRight || wantsLeft || wantsDown || wantsUp) {
      tryMoveTile(start.index);
    }
  };

  return (
    <div className="rounded-3xl border border-pink-200 bg-white/90 p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-bold text-purple-950">
            Our Secret Puzzle 🧩
          </h3>
          <p className="text-xs text-purple-800/75">
            Tap ya drag karke tiles ko sahi jagah lagao aur humari photo complete karo!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => resetPuzzle(3)}
            className={`min-h-[38px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition ${
              gridSize === 3
                ? "bg-pink-500 text-white"
                : "border border-pink-200 bg-white text-purple-900"
            }`}
          >
            3×3 Mode
          </button>
          <button
            type="button"
            onClick={() => resetPuzzle(4)}
            className={`min-h-[38px] cursor-pointer rounded-full px-3.5 text-xs font-semibold transition ${
              gridSize === 4
                ? "bg-purple-500 text-white"
                : "border border-purple-200 bg-white text-purple-900"
            }`}
          >
            4×4 Mode
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-purple-900">
        <span>Moves: {moves}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-3.5 text-pink-700"
          >
            {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showPreview ? "Hide Preview" : "Preview Photo"}</span>
          </button>
          <button
            type="button"
            onClick={() => resetPuzzle(gridSize)}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-purple-200 bg-purple-50 px-3.5 text-purple-800"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Board & Optional Preview */}
      <div className="flex flex-col items-center gap-5 md:flex-row md:items-start md:justify-center">
        <div
          className="relative w-full max-w-[340px] overflow-hidden rounded-2xl border-2 border-pink-200 bg-pink-50 p-1.5 shadow-md"
          style={{
            aspectRatio: `${activePhoto.width} / ${activePhoto.height}`,
            touchAction: "none",
          }}
        >
          {won ? (
            <motion.div
              initial={{ opacity: 0.5, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-full w-full overflow-hidden rounded-xl"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="h-full w-full object-contain"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-purple-950/85 to-transparent p-4 text-center text-white">
                <p className="flex items-center justify-center gap-1.5 font-display text-xl font-bold">
                  <Sparkles className="h-5 w-5 text-pink-300" />
                  Puzzle Complete! ❤️
                </p>
                <p className="text-xs text-pink-100">
                  Solved in {moves} moves! +{gridSize === 3 ? 25 : 35} Love Points
                </p>
              </div>
            </motion.div>
          ) : (
            <div
              className="grid h-full w-full gap-1"
              style={{
                gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
              }}
            >
              {board.map((tileValue, index) => {
                if (tileValue === emptyValue) {
                  return (
                    <div
                      key={`empty-${index}`}
                      className="rounded-lg border border-dashed border-pink-300/70 bg-pink-100/40"
                    />
                  );
                }

                const origRow = Math.floor(tileValue / gridSize);
                const origCol = tileValue % gridSize;
                const posX = gridSize > 1 ? (origCol / (gridSize - 1)) * 100 : 0;
                const posY = gridSize > 1 ? (origRow / (gridSize - 1)) * 100 : 0;

                return (
                  <button
                    key={tileValue}
                    type="button"
                    onPointerDown={(e) => handleTilePointerDown(e, index)}
                    onPointerUp={(e) => handleTilePointerUp(e, index)}
                    aria-label={`Puzzle tile ${tileValue + 1}`}
                    style={{
                      backgroundImage: `url(${activePhoto.src})`,
                      backgroundSize: `${gridSize * 100}% ${gridSize * 100}%`,
                      backgroundPosition: `${posX}% ${posY}%`,
                    }}
                    className="h-full w-full cursor-pointer rounded-lg border border-white/70 shadow-xs transition-transform active:scale-95"
                  />
                );
              })}
            </div>
          )}
        </div>

        {showPreview && (
          <div className="w-full max-w-[200px] rounded-2xl border border-purple-100 bg-purple-50/60 p-2 text-center">
            <img
              src={activePhoto.src}
              alt="Puzzle reference"
              className="w-full rounded-xl object-contain"
            />
            <p className="mt-1.5 text-[11px] font-medium text-purple-800">Reference Photo</p>
          </div>
        )}
      </div>

      {/* Choose another photo */}
      <div className="mt-5">
        <p className="mb-2 text-xs font-semibold text-purple-900/75">
          Choose another photograph for puzzle:
        </p>
        <div className="flex flex-wrap gap-2">
          {selectablePhotos.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setPhotoId(m.id);
                setBoard(createSolvableBoard(gridSize));
                setMoves(0);
                setWon(false);
              }}
              className={`relative h-12 w-12 cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                m.id === photoId ? "border-pink-500 ring-2 ring-pink-200" : "border-pink-100"
              }`}
              title={m.title}
            >
              <img src={m.src} alt={m.alt} className="h-full w-full object-cover" />
              {m.id === photoId && (
                <span className="absolute right-0.5 bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-pink-500 text-white">
                  <Check className="h-2.5 w-2.5" />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
