import React from "react";
import { GameScreen } from "@/components/play/GameScreen";

export const metadata = {
  title: "Landmark Guess Mini-Game — Chalo Dekhe Bharat!",
  description: "Test your knowledge of iconic Indian landmarks, earn achievement badges, and beat your best score.",
};

export default function PlayPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header Banner */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sindoorMaroon/10 border border-sindoorMaroon/30 text-sindoorMaroon text-xs font-mono font-semibold uppercase tracking-wider">
          <span>🎯</span> Timed Heritage Quiz
        </div>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-marbleIvory tracking-tight">
          Landmark Guess <span className="text-marigold">Mini-Game</span>
        </h1>
        <p className="text-sm sm:text-base text-marbleIvory/75 max-w-2xl mx-auto font-body">
          Identify zoomed Indian heritage monuments before the 15-second timer runs out. Earn speed bonuses, build answer streaks, and collect gold-leaf badges.
        </p>
      </div>

      {/* Main Game Screen */}
      <GameScreen />
    </div>
  );
}
