"use client";

import React, { useState, useEffect } from "react";
import { RangoliMotif } from "@/components/RangoliMotif";

interface LoadingStateProps {
  destination: string;
}

const statusLines = [
  "Consulting local Indian heritage guides...",
  "Calculating optimal daily transport routes...",
  "Curating regional culinary recommendations...",
  "Formatting day-by-day budget estimates...",
];

export const LoadingState: React.FC<LoadingStateProps> = ({ destination }) => {
  const [lineIdx, setLineIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setLineIdx((prev) => (prev + 1) % statusLines.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-xl mx-auto py-16 px-6 text-center bg-indigoDusk/90 border border-goldLeaf/30 rounded-2xl shadow-2xl space-y-6">
      <RangoliMotif size={140} loop={true} strokeColor="var(--marigold)" />
      <div className="space-y-2">
        <h3 className="text-2xl font-display font-bold text-marigold">
          Crafting Yatra for {destination}...
        </h3>
        <p className="text-sm font-mono text-peacockTeal transition-all">{statusLines[lineIdx]}</p>
      </div>
    </div>
  );
};

interface ErrorStateProps {
  error: string;
  onRetry: () => void;
  onSelectQuickPick: (dest: string) => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ error, onRetry, onSelectQuickPick }) => {
  return (
    <div className="max-w-xl mx-auto py-12 px-6 text-center bg-indigoDusk/90 border border-sindoorMaroon/50 rounded-2xl shadow-2xl space-y-6">
      <div className="text-4xl">⚠️</div>
      <div className="space-y-2">
        <h3 className="text-xl font-display font-bold text-sindoorMaroon">Generation Notice</h3>
        <p className="text-sm text-marbleIvory/80 leading-relaxed font-body">{error}</p>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={onRetry}
          className="px-6 py-2.5 rounded-lg bg-sindoorMaroon text-marbleIvory font-bold hover:bg-sindoorMaroon/90 transition-colors"
        >
          Try Again 🔄
        </button>
      </div>

      <div className="pt-4 border-t border-white/10 space-y-3">
        <span className="text-xs font-mono text-goldLeaf block">Or try our curated sample plans:</span>
        <div className="flex justify-center gap-2">
          {["Jaipur", "Kerala", "Varanasi"].map((dest) => (
            <button
              key={dest}
              onClick={() => onSelectQuickPick(dest)}
              className="px-3.5 py-1.5 rounded-full bg-white/10 text-marbleIvory text-xs font-mono hover:bg-marigold hover:text-indigoDusk transition-colors"
            >
              {dest}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
