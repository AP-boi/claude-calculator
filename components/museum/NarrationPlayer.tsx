"use client";

import React from "react";
import { useSpeech } from "@/lib/tts";

interface NarrationPlayerProps {
  text: string;
  eraTitle: string;
}

export const NarrationPlayer: React.FC<NarrationPlayerProps> = ({ text, eraTitle }) => {
  const { state, progress, isSupported, speak, pause, resume, cancel } = useSpeech(text);

  if (!isSupported) return null;

  return (
    <div className="flex items-center gap-3 bg-indigoDusk/80 border border-goldLeaf/30 rounded-xl px-4 py-2.5 shadow-lg backdrop-blur-md">
      <button
        onClick={() => {
          if (state === "playing") pause();
          else if (state === "paused") resume();
          else speak();
        }}
        className="flex items-center justify-center w-10 h-10 rounded-full bg-marigold text-indigoDusk font-bold hover:scale-105 transition-transform focus-visible:ring-2 focus-visible:ring-marigold"
        aria-label={
          state === "playing"
            ? `Pause narration for ${eraTitle}`
            : `Play audio narration for ${eraTitle}`
        }
      >
        {state === "playing" ? "⏸" : "🔊"}
      </button>

      <div className="flex-1 space-y-1">
        <div className="flex justify-between items-center text-xs font-mono text-marbleIvory/80">
          <span>{state === "playing" ? "Listening..." : state === "paused" ? "Paused" : "Listen Narrative"}</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-marigold h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {(state === "playing" || state === "paused") && (
        <button
          onClick={cancel}
          className="text-xs text-marbleIvory/50 hover:text-sindoorMaroon font-mono px-2 py-1"
          aria-label="Stop audio narration"
        >
          Stop
        </button>
      )}
    </div>
  );
};
