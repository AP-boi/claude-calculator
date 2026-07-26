"use client";

import React from "react";
import { Era } from "@/lib/types";
import { CommonsImage } from "@/components/CommonsImage";
import { HotspotLayer } from "./HotspotLayer";
import { NarrationPlayer } from "./NarrationPlayer";

interface EraWingProps {
  era: Era;
  isActive: boolean;
}

export const EraWing: React.FC<EraWingProps> = ({ era }) => {
  return (
    <section
      id={`era-${era.id}`}
      aria-label={`${era.title} (${era.period})`}
      className="min-h-screen w-full snap-start flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 border-b border-goldLeaf/20 bg-indigoDusk relative"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Interactive Hero Image with Hotspot Layer */}
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden shadow-2xl border border-goldLeaf/30 bg-black/40">
          <CommonsImage
            imageId={era.heroImageId}
            alt={era.title}
            priority={era.order === 1}
            aspectRatio="16 / 10"
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="w-full h-full object-cover"
          />
          <HotspotLayer hotspots={era.hotspots} />
        </div>

        {/* Right Column: Narrative Content & TTS Voice Player */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-goldLeaf/10 border border-goldLeaf/30 text-goldLeaf text-xs font-mono font-semibold">
              <span>✦</span> {era.period} · Era #{era.order}
            </div>

            <h2 className="text-3xl sm:text-4xl font-display font-bold text-marbleIvory tracking-tight">
              {era.title}
            </h2>
            <p className="text-sm font-display text-marigold italic">{era.tagline}</p>
          </div>

          <p className="text-sm sm:text-base text-marbleIvory/85 leading-relaxed font-body">
            {era.narrative}
          </p>

          {/* Web Speech API TTS Voice Player */}
          <NarrationPlayer text={era.narrative} eraTitle={era.title} />

          {/* Supporting Artifacts Thumbnails */}
          <div className="pt-2 space-y-2">
            <h3 className="text-xs font-mono uppercase text-goldLeaf tracking-wider">
              Featured Artifacts & Architecture
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {era.supportingImageIds.map((suppId, i) => (
                <div key={suppId || i} className="rounded-lg overflow-hidden border border-white/10 shadow-md">
                  <CommonsImage
                    imageId={suppId}
                    alt={`${era.title} Artifact ${i + 1}`}
                    showAttribution={false}
                    aspectRatio="4 / 3"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
