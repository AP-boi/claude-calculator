"use client";

import React, { useEffect } from "react";
import { GalleryItem } from "@/lib/types";
import { CommonsImage } from "@/components/CommonsImage";
import { AttributionLine } from "@/components/AttributionLine";
import manifestData from "@/data/images.manifest.json";

interface LightboxProps {
  item: GalleryItem | null;
  itemsList: GalleryItem[];
  onClose: () => void;
  onNavigate: (newItem: GalleryItem) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ item, itemsList, onClose, onNavigate }) => {
  useEffect(() => {
    if (!item) return;

    // Lock body scroll
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        const idx = itemsList.findIndex((i) => i.id === item.id);
        if (idx !== -1 && idx < itemsList.length - 1) {
          onNavigate(itemsList[idx + 1]);
        } else if (itemsList.length > 0) {
          onNavigate(itemsList[0]);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = itemsList.findIndex((i) => i.id === item.id);
        if (idx > 0) {
          onNavigate(itemsList[idx - 1]);
        } else if (itemsList.length > 0) {
          onNavigate(itemsList[itemsList.length - 1]);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, itemsList, onClose, onNavigate]);

  if (!item) return null;

  const currentIdx = itemsList.findIndex((i) => i.id === item.id);
  const manifestEntry = (manifestData as Record<string, { author: string; license: string; descriptionUrl: string }>)[item.imageId];

  const handlePrev = () => {
    if (currentIdx > 0) {
      onNavigate(itemsList[currentIdx - 1]);
    } else if (itemsList.length > 0) {
      onNavigate(itemsList[itemsList.length - 1]);
    }
  };

  const handleNext = () => {
    if (currentIdx < itemsList.length - 1) {
      onNavigate(itemsList[currentIdx + 1]);
    } else if (itemsList.length > 0) {
      onNavigate(itemsList[0]);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
    >
      {/* Background Click to Close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-5xl bg-indigoDusk border border-goldLeaf/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 text-marbleIvory flex items-center justify-center hover:bg-sindoorMaroon transition-colors focus-visible:ring-2 focus-visible:ring-marigold"
          aria-label="Close Lightbox"
        >
          ✕
        </button>

        {/* Left Column: Image View */}
        <div className="lg:w-3/5 relative bg-black flex items-center justify-center p-2 min-h-[300px]">
          <CommonsImage
            imageId={item.imageId}
            alt={item.title}
            priority={true}
            showAttribution={false}
            aspectRatio="16 / 10"
            className="w-full h-full object-contain"
          />

          {/* Prev / Next Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-marbleIvory flex items-center justify-center hover:bg-marigold hover:text-indigoDusk transition-all"
            aria-label="Previous photo"
          >
            ←
          </button>

          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-marbleIvory flex items-center justify-center hover:bg-marigold hover:text-indigoDusk transition-all"
            aria-label="Next photo"
          >
            →
          </button>
        </div>

        {/* Right Column: Cultural Details & Attribution */}
        <div className="lg:w-2/5 p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-peacockTeal bg-peacockTeal/10 px-3 py-1 rounded-full border border-peacockTeal/30">
                📍 {item.location}
              </span>
              <span className="text-xs font-mono text-marbleIvory/60">
                {currentIdx + 1} of {itemsList.length}
              </span>
            </div>

            <h3 id="lightbox-title" className="text-2xl font-display font-bold text-marbleIvory">
              {item.title}
            </h3>

            <p className="text-sm text-marbleIvory/90 leading-relaxed font-body italic border-l-2 border-goldLeaf pl-3">
              &quot;{item.caption}&quot;
            </p>

            <p className="text-sm text-marbleIvory/80 leading-relaxed font-body">{item.story}</p>
          </div>

          <div className="pt-4 border-t border-white/10 space-y-2">
            <h4 className="text-[11px] font-mono uppercase text-goldLeaf">Media Attribution</h4>
            {manifestEntry && (
              <AttributionLine
                author={manifestEntry.author}
                license={manifestEntry.license}
                descriptionUrl={manifestEntry.descriptionUrl}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
