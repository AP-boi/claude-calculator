"use client";

import React, { useState } from "react";
import { Achievement } from "@/lib/types";

interface SummaryScreenProps {
  score: number;
  bestScore: number;
  correctAnswers: number;
  totalQuestions: number;
  achievements: Achievement[];
  onPlayAgain: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  score,
  bestScore,
  correctAnswers,
  totalQuestions,
  achievements,
  onPlayAgain,
}) => {
  const [copied, setCopied] = useState(false);
  const accuracy = Math.round((correctAnswers / totalQuestions) * 100);

  const handleShare = async () => {
    const text = `🎯 I scored ${score} pts with ${accuracy}% accuracy in Chalo Dekhe Bharat Landmark Quiz! Test your knowledge of India's iconic heritage landmarks:`;
    const url = typeof window !== "undefined" ? window.location.href : "";

    if (navigator.share) {
      try {
        await navigator.share({ title: "Chalo Dekhe Bharat Landmark Quiz", text, url });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      console.warn("Failed to copy to clipboard");
    }
  };


  return (
    <div className="max-w-2xl mx-auto py-12 px-6 bg-indigoDusk/90 border border-goldLeaf/30 rounded-2xl shadow-2xl space-y-8 text-center backdrop-blur-md">
      <div className="space-y-2">
        <span className="text-5xl">🏆</span>
        <h2 className="text-3xl font-display font-bold text-marbleIvory">Quiz Completed!</h2>
        <p className="text-sm text-marbleIvory/70 font-body">
          Great job exploring India&apos;s timeless architectural wonders.
        </p>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-3 gap-4 bg-black/40 border border-white/10 rounded-xl p-4">
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase text-goldLeaf">Final Score</span>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-marigold">{score}</div>
        </div>
        <div className="space-y-1 border-x border-white/10">
          <span className="text-[11px] font-mono uppercase text-goldLeaf">Best Score</span>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-peacockTeal">{bestScore}</div>
        </div>
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase text-goldLeaf">Accuracy</span>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-marbleIvory">{accuracy}%</div>
        </div>
      </div>

      {/* Earned Badges & Achievements */}
      <div className="space-y-3 text-left border-t border-white/10 pt-6">
        <h3 className="text-xs font-mono uppercase text-goldLeaf font-semibold">
          🎖️ Earned Heritage Badges
        </h3>
        {achievements.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {achievements.map((ach) => (
              <div key={ach.id} className="p-3 rounded-xl bg-goldLeaf/10 border border-goldLeaf/30 flex items-center gap-3">
                <span className="text-2xl">{ach.icon}</span>
                <div>
                  <h4 className="text-xs font-bold text-marigold">{ach.title}</h4>
                  <p className="text-[11px] text-marbleIvory/75 leading-tight">{ach.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-marbleIvory/50">Complete more questions with high speed and accuracy to unlock badges!</p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <button
          onClick={onPlayAgain}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-marigold text-indigoDusk font-bold hover:bg-marigold/90 transition-colors shadow-lg"
        >
          Play Again 🎯
        </button>

        <button
          onClick={handleShare}
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-peacockTeal/20 text-peacockTeal border border-peacockTeal/40 font-bold hover:bg-peacockTeal/30 transition-colors"
        >
          {copied ? "Copied to Clipboard! ✓" : "Share Score 📲"}
        </button>
      </div>
    </div>
  );
};
