import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const STORAGE_KEY = "silkus_little_universe_progress_v1";

export interface UniverseProgressState {
  enteredUniverse: boolean;
  points: number;
  completedGames: string[];
  bestScores: Record<string, number>;
  unlockedRewardIds: string[];
  favouriteMemoryIds: string[];
  selectedSpecialMemoryId: string | null;
  dreamDateChoice: string | null;
  hugCount: number;
  letterOpened: boolean;
}

const defaultState: UniverseProgressState = {
  enteredUniverse: false,
  points: 0,
  completedGames: [],
  bestScores: {},
  unlockedRewardIds: [],
  favouriteMemoryIds: [],
  selectedSpecialMemoryId: null,
  dreamDateChoice: null,
  hugCount: 0,
  letterOpened: false,
};

function loadInitialState(): UniverseProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<UniverseProgressState>;
    return {
      ...defaultState,
      ...parsed,
      completedGames: Array.isArray(parsed.completedGames) ? parsed.completedGames : [],
      unlockedRewardIds: Array.isArray(parsed.unlockedRewardIds) ? parsed.unlockedRewardIds : [],
      favouriteMemoryIds: Array.isArray(parsed.favouriteMemoryIds) ? parsed.favouriteMemoryIds : [],
      bestScores:
        parsed.bestScores && typeof parsed.bestScores === "object" ? parsed.bestScores : {},
    };
  } catch {
    return defaultState;
  }
}

interface UniverseContextValue {
  state: UniverseProgressState;
  enterUniverse: () => void;
  awardPoints: (amount: number, gameId?: string, score?: number) => void;
  toggleFavouriteMemory: (memoryId: string) => void;
  setSelectedSpecialMemory: (memoryId: string) => void;
  setDreamDateChoice: (choice: string) => void;
  sendVirtualHug: () => void;
  markLetterOpened: () => void;
  claimReward: (rewardId: string) => void;
  resetProgress: () => void;
}

const UniverseContext = createContext<UniverseContextValue | null>(null);

export const UniverseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UniverseProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  const enterUniverse = useCallback(() => {
    setState((prev) => ({ ...prev, enteredUniverse: true }));
  }, []);

  const awardPoints = useCallback((amount: number, gameId?: string, score?: number) => {
    setState((prev) => {
      const nextCompleted =
        gameId && !prev.completedGames.includes(gameId)
          ? [...prev.completedGames, gameId]
          : prev.completedGames;

      const nextBestScores = { ...prev.bestScores };
      if (gameId && typeof score === "number") {
        nextBestScores[gameId] = Math.max(nextBestScores[gameId] ?? 0, score);
      }

      return {
        ...prev,
        points: prev.points + Math.max(0, amount),
        completedGames: nextCompleted,
        bestScores: nextBestScores,
      };
    });
  }, []);

  const toggleFavouriteMemory = useCallback((memoryId: string) => {
    setState((prev) => {
      const exists = prev.favouriteMemoryIds.includes(memoryId);
      return {
        ...prev,
        favouriteMemoryIds: exists
          ? prev.favouriteMemoryIds.filter((id) => id !== memoryId)
          : [...prev.favouriteMemoryIds, memoryId],
      };
    });
  }, []);

  const setSelectedSpecialMemory = useCallback((memoryId: string) => {
    setState((prev) => {
      const isFirstPick = !prev.selectedSpecialMemoryId;
      const favs = prev.favouriteMemoryIds.includes(memoryId)
        ? prev.favouriteMemoryIds
        : [...prev.favouriteMemoryIds, memoryId];
      return {
        ...prev,
        selectedSpecialMemoryId: memoryId,
        favouriteMemoryIds: favs,
        points: prev.points + (isFirstPick ? 10 : 0),
      };
    });
  }, []);

  const setDreamDateChoice = useCallback((choice: string) => {
    setState((prev) => ({
      ...prev,
      dreamDateChoice: choice,
      points: prev.points + (prev.dreamDateChoice ? 0 : 10),
    }));
  }, []);

  const sendVirtualHug = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hugCount: prev.hugCount + 1,
      points: prev.points + (prev.hugCount === 0 ? 10 : 2),
    }));
  }, []);

  const markLetterOpened = useCallback(() => {
    setState((prev) => ({ ...prev, letterOpened: true }));
  }, []);

  const claimReward = useCallback((rewardId: string) => {
    setState((prev) => {
      if (prev.unlockedRewardIds.includes(rewardId)) return prev;
      return {
        ...prev,
        unlockedRewardIds: [...prev.unlockedRewardIds, rewardId],
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState({ ...defaultState, enteredUniverse: true });
  }, []);

  return (
    <UniverseContext.Provider
      value={{
        state,
        enterUniverse,
        awardPoints,
        toggleFavouriteMemory,
        setSelectedSpecialMemory,
        setDreamDateChoice,
        sendVirtualHug,
        markLetterOpened,
        claimReward,
        resetProgress,
      }}
    >
      {children}
    </UniverseContext.Provider>
  );
};

export function useUniverseProgress() {
  const ctx = useContext(UniverseContext);
  if (!ctx) {
    throw new Error("useUniverseProgress must be used inside UniverseProvider");
  }
  return ctx;
}
