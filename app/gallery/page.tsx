"use client";

import React, { useState } from "react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { GalleryItem } from "@/lib/types";
import { CategoryTabs, CategoryFilter } from "@/components/gallery/CategoryTabs";
import { BentoGrid } from "@/components/gallery/BentoGrid";
import { Lightbox } from "@/components/gallery/Lightbox";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [selectedLightboxItem, setSelectedLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-peacockTeal/10 border border-peacockTeal/30 text-peacockTeal text-xs font-mono font-semibold uppercase tracking-wider">
          <span>🖼️</span> Cultural Vistas & Landscapes
        </div>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-marbleIvory tracking-tight">
          Interactive <span className="text-peacockTeal">Photo Gallery</span>
        </h1>
        <p className="text-sm sm:text-base text-marbleIvory/75 max-w-2xl mx-auto font-body">
          Explore high-resolution cultural vistas, architectural wonders, and natural landscapes across the Indian subcontinent.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <CategoryTabs activeCategory={activeCategory} onSelectCategory={setActiveCategory} />

      {/* Bento Grid Gallery */}
      {filteredItems.length > 0 ? (
        <BentoGrid items={filteredItems} onOpenLightbox={setSelectedLightboxItem} />
      ) : (
        <div className="text-center py-16 bg-indigoDusk border border-white/10 rounded-2xl p-8 space-y-3">
          <span className="text-4xl">🔍</span>
          <h3 className="text-lg font-display text-marigold font-bold">No Photos Found</h3>
          <p className="text-xs text-marbleIvory/60">Try selecting a different category tab above.</p>
        </div>
      )}

      {/* Lightbox Modal Dialog */}
      <Lightbox
        item={selectedLightboxItem}
        itemsList={filteredItems}
        onClose={() => setSelectedLightboxItem(null)}
        onNavigate={setSelectedLightboxItem}
      />
    </div>
  );
}
