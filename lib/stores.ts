import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Achievement } from "./types";

interface GameState {
  score: number;
  streak: number;
  bestScore: number;
  currentIndex: number;
  achievements: Achievement[];
  recordScore: (points: number, isCorrect: boolean) => void;
  unlockAchievement: (achievement: Achievement) => void;
  resetGame: () => void;
}

interface MuseumState {
  activeEraId: string;
  visitedEras: string[];
  setActiveEra: (eraId: string) => void;
  markVisited: (eraId: string) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      score: 0,
      streak: 0,
      bestScore: 0,
      currentIndex: 0,
      achievements: [],
      recordScore: (points, isCorrect) =>
        set((state) => {
          const newScore = state.score + points;
          const newStreak = isCorrect ? state.streak + 1 : 0;
          const newBest = Math.max(state.bestScore, newScore);
          return {
            score: newScore,
            streak: newStreak,
            bestScore: newBest,
            currentIndex: state.currentIndex + 1,
          };
        }),
      unlockAchievement: (achievement) =>
        set((state) => {
          if (state.achievements.some((a) => a.id === achievement.id)) return state;
          return {
            achievements: [...state.achievements, { ...achievement, unlockedAt: new Date().toISOString() }],
          };
        }),
      resetGame: () =>
        set({
          score: 0,
          streak: 0,
          currentIndex: 0,
        }),
    }),
    {
      name: "cdb-game-v1",
      partialize: (state) => ({ bestScore: state.bestScore, achievements: state.achievements }),
    }
  )
);

export const useMuseumStore = create<MuseumState>((set) => ({
  activeEraId: "indus_valley",
  visitedEras: ["indus_valley"],
  setActiveEra: (eraId) =>
    set((state) => ({
      activeEraId: eraId,
      visitedEras: state.visitedEras.includes(eraId) ? state.visitedEras : [...state.visitedEras, eraId],
    })),
  markVisited: (eraId) =>
    set((state) => ({
      visitedEras: state.visitedEras.includes(eraId) ? state.visitedEras : [...state.visitedEras, eraId],
    })),
}));
