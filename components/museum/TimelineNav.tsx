"use client";

import React, { useRef } from "react";
import { Era } from "@/lib/types";

interface TimelineNavProps {
  eras: Era[];
  activeEraId: string;
  visitedEras: string[];
  onSelectEra: (eraId: string) => void;
}

export const TimelineNav: React.FC<TimelineNavProps> = ({
  eras,
  activeEraId,
  visitedEras,
  onSelectEra,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent, currentIdx: number) => {
    let targetIdx = currentIdx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      targetIdx = (currentIdx + 1) % eras.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      targetIdx = (currentIdx - 1 + eras.length) % eras.length;
    }
    if (targetIdx !== currentIdx) {
      e.preventDefault();
      onSelectEra(eras[targetIdx].id);
    }
  };

  return (
    <nav
      className="sticky top-16 z-40 bg-indigoDusk/90 backdrop-blur-md border-b border-goldLeaf/20 py-3 px-4 sm:px-6 shadow-md"
      aria-label="Historical Eras Timeline"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Visited Progress Indicator */}
        <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-goldLeaf">
          <span>Timeline:</span>
          <span className="px-2 py-0.5 rounded-full bg-white/10 text-marigold font-bold">
            {visitedEras.length}/{eras.length} Visited
          </span>
        </div>

        {/* Scrollable Timeline Dots */}
        <div
          ref={containerRef}
          className="flex-1 flex items-center overflow-x-auto no-scrollbar space-x-6 py-1 px-2"
          role="tablist"
          aria-label="Eras Navigation"
        >
          {eras.map((era, index) => {
            const isActive = era.id === activeEraId;
            const isVisited = visitedEras.includes(era.id);

            return (
              <button
                key={era.id}
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectEra(era.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`relative flex items-center gap-2.5 whitespace-nowrap text-xs font-medium transition-colors focus:outline-none ${
                  isActive
                    ? "text-marigold font-bold"
                    : isVisited
                    ? "text-marbleIvory/90 hover:text-marigold"
                    : "text-marbleIvory/50 hover:text-marbleIvory"
                }`}
              >
                {/* Connecting Dot */}
                <span
                  className={`w-3 h-3 rounded-full transition-transform ${
                    isActive
                      ? "bg-marigold scale-125 ring-4 ring-marigold/30"
                      : isVisited
                      ? "bg-peacockTeal"
                      : "bg-white/30"
                  }`}
                />
                <span>{era.title}</span>
                <span className="text-[10px] opacity-60 font-mono">({era.period})</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
