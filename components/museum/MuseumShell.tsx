"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { ERAS } from "@/data/eras";
import { TimelineNav } from "./TimelineNav";
import { EraWing } from "./EraWing";
import { useMuseumStore } from "@/lib/stores";

export const MuseumShell: React.FC = () => {
  const { activeEraId, visitedEras, setActiveEra, markVisited } = useMuseumStore();
  const containerRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver to update active era on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const eraId = entry.target.id.replace("era-", "");
            setActiveEra(eraId);
            markVisited(eraId);
          }
        });
      },
      { threshold: 0.5 }
    );

    ERAS.forEach((era) => {
      const el = document.getElementById(`era-${era.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveEra, markVisited]);

  const handleSelectEra = useCallback((eraId: string) => {
    setActiveEra(eraId);
    markVisited(eraId);
    const el = document.getElementById(`era-${eraId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, [setActiveEra, markVisited]);

  const activeIndex = ERAS.findIndex((e) => e.id === activeEraId);

  const navigatePrev = () => {
    if (activeIndex > 0) {
      handleSelectEra(ERAS[activeIndex - 1].id);
    }
  };

  const navigateNext = () => {
    if (activeIndex < ERAS.length - 1) {
      handleSelectEra(ERAS[activeIndex + 1].id);
    }
  };

  // Global keyboard navigation for snap wings
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "PageDown" || (e.key === "ArrowDown" && e.altKey)) {
        e.preventDefault();
        if (activeIndex < ERAS.length - 1) {
          handleSelectEra(ERAS[activeIndex + 1].id);
        }
      } else if (e.key === "PageUp" || (e.key === "ArrowUp" && e.altKey)) {
        e.preventDefault();
        if (activeIndex > 0) {
          handleSelectEra(ERAS[activeIndex - 1].id);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, handleSelectEra]);



  return (
    <div className="relative min-h-screen bg-indigoDusk">
      {/* Sticky Timeline Navigation Header */}
      <TimelineNav
        eras={ERAS}
        activeEraId={activeEraId}
        visitedEras={visitedEras}
        onSelectEra={handleSelectEra}
      />

      {/* Snap Scroll Container */}
      <div
        ref={containerRef}
        className="h-[calc(100vh-4rem)] overflow-y-auto snap-y snap-mandatory no-scrollbar"
      >
        {ERAS.map((era) => (
          <EraWing key={era.id} era={era} isActive={era.id === activeEraId} />
        ))}
      </div>

      {/* Floating Prev / Next Quick Nav Controls */}
      <div className="fixed bottom-6 right-6 z-30 flex items-center gap-2 bg-indigoDusk/90 border border-goldLeaf/30 rounded-full p-1.5 shadow-2xl backdrop-blur-md">
        <button
          onClick={navigatePrev}
          disabled={activeIndex === 0}
          className="w-10 h-10 rounded-full bg-white/10 text-marbleIvory flex items-center justify-center hover:bg-marigold hover:text-indigoDusk disabled:opacity-30 disabled:pointer-events-none transition-all"
          aria-label="Previous Era Wing"
        >
          ↑
        </button>
        <span className="text-xs font-mono text-goldLeaf px-1">
          {activeIndex + 1}/{ERAS.length}
        </span>
        <button
          onClick={navigateNext}
          disabled={activeIndex === ERAS.length - 1}
          className="w-10 h-10 rounded-full bg-white/10 text-marbleIvory flex items-center justify-center hover:bg-marigold hover:text-indigoDusk disabled:opacity-30 disabled:pointer-events-none transition-all"
          aria-label="Next Era Wing"
        >
          ↓
        </button>
      </div>
    </div>
  );
};
