"use client";

import React from "react";
import { GalleryItem } from "@/lib/types";
import { CommonsImage } from "@/components/CommonsImage";

interface GalleryTileProps {
  item: GalleryItem;
  onOpenLightbox: (item: GalleryItem) => void;
  priority?: boolean;
}

export const GalleryTile: React.FC<GalleryTileProps> = ({ item, onOpenLightbox, priority = false }) => {
  return (
    <button
      onClick={() => onOpenLightbox(item)}
      className="group relative w-full h-full rounded-2xl overflow-hidden border border-white/10 hover:border-goldLeaf/50 focus-visible:ring-4 focus-visible:ring-marigold transition-all duration-300 shadow-lg text-left bg-indigoDusk"
      aria-label={`View photo: ${item.title} at ${item.location}`}
    >
      <CommonsImage
        imageId={item.imageId}
        alt={item.title}
        priority={priority}
        showAttribution={false}
        aspectRatio="100%"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Gradient Overlay & Caption */}
      <div className="absolute inset-0 bg-gradient-to-t from-indigoDusk/95 via-indigoDusk/30 to-transparent p-5 flex flex-col justify-end opacity-90 @media(hover:hover):opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="space-y-1 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          <span className="text-[10px] font-mono uppercase tracking-wider text-peacockTeal bg-peacockTeal/10 px-2 py-0.5 rounded-full border border-peacockTeal/30">
            📍 {item.location}
          </span>
          <h3 className="text-lg font-display font-bold text-marbleIvory group-hover:text-marigold transition-colors">
            {item.title}
          </h3>
          <p className="text-xs text-marbleIvory/80 line-clamp-2 font-body">{item.caption}</p>
        </div>
      </div>
    </button>
  );
};
