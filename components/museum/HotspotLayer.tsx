"use client";

import React, { useState, useEffect } from "react";
import { Hotspot } from "@/lib/types";

interface HotspotLayerProps {
  hotspots: Hotspot[];
}

export const HotspotLayer: React.FC<HotspotLayerProps> = ({ hotspots }) => {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

  // Close popover on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveHotspot(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {/* Hotspot Markers over hero image */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {hotspots.map((spot) => {
          const isOpen = activeHotspot?.id === spot.id;
          return (
            <div
              key={spot.id}
              className="absolute pointer-events-auto"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <button
                onClick={() => setActiveHotspot(isOpen ? null : spot)}
                className={`relative flex items-center justify-center -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-marigold text-indigoDusk font-bold text-xs shadow-lg transition-transform focus-visible:ring-4 focus-visible:ring-marigold ${
                  isOpen ? "scale-125 ring-4 ring-marigold/50" : "hover:scale-110"
                }`}
                aria-label={`Hotspot: ${spot.title}`}
                aria-expanded={isOpen}
              >
                {/* Static ring under reduced motion, pulsing ring normally */}
                <span className="absolute inset-0 rounded-full bg-marigold/40 animate-ping pointer-events-none motion-reduce:hidden" />
                <span>✦</span>
              </button>

              {/* Desktop Popover View (≥640px) */}
              {isOpen && (
                <div className="hidden sm:block absolute left-1/2 bottom-full mb-3 -translate-x-1/2 w-72 p-4 bg-indigoDusk/95 border border-goldLeaf/40 rounded-xl shadow-2xl backdrop-blur-md z-30 text-left space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="font-display font-bold text-marigold text-sm">{spot.title}</h4>
                    <button
                      onClick={() => setActiveHotspot(null)}
                      className="text-marbleIvory/60 hover:text-marbleIvory text-xs px-1"
                      aria-label="Close popover"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-xs text-marbleIvory/80 leading-relaxed font-body">{spot.body}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile Bottom Sheet View (<640px) */}
      {activeHotspot && (
        <div className="sm:hidden fixed inset-x-0 bottom-0 z-50 bg-indigoDusk/95 border-t border-goldLeaf/30 p-6 rounded-t-2xl shadow-2xl backdrop-blur-lg space-y-3">
          <div className="flex justify-between items-center border-b border-white/10 pb-2">
            <h4 className="font-display font-bold text-marigold text-base">{activeHotspot.title}</h4>
            <button
              onClick={() => setActiveHotspot(null)}
              className="p-1 rounded bg-white/10 text-marbleIvory text-sm"
              aria-label="Close details"
            >
              ✕
            </button>
          </div>
          <p className="text-sm text-marbleIvory/90 leading-relaxed">{activeHotspot.body}</p>
        </div>
      )}
    </>
  );
};
