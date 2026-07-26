"use client";

import React from "react";

export type CategoryFilter = "all" | "landscapes" | "culture" | "festivals" | "food" | "heritage";

interface CategoryTabsProps {
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
}

const categories: { id: CategoryFilter; label: string; icon: string }[] = [
  { id: "all", label: "All Vistas", icon: "🌐" },
  { id: "landscapes", label: "Landscapes", icon: "⛰️" },
  { id: "heritage", label: "Heritage Monuments", icon: "🏛️" },
  { id: "culture", label: "Culture & Traditions", icon: "🎨" },
  { id: "festivals", label: "Festivals & Lights", icon: "🪔" },
  { id: "food", label: "Culinary Arts", icon: "🍲" },
];

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent, currentIdx: number) => {
    let targetIdx = currentIdx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      targetIdx = (currentIdx + 1) % categories.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      targetIdx = (currentIdx - 1 + categories.length) % categories.length;
    }
    if (targetIdx !== currentIdx) {
      e.preventDefault();
      onSelectCategory(categories[targetIdx].id);
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Gallery Category Filters"
      className="flex items-center justify-center flex-wrap gap-2 py-4"
    >
      {categories.map((cat, idx) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelectCategory(cat.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all focus-visible:ring-2 focus-visible:ring-peacockTeal ${
              isActive
                ? "bg-peacockTeal text-indigoDusk shadow-lg scale-105 font-bold"
                : "bg-indigoDusk/80 text-marbleIvory/80 border border-white/10 hover:border-peacockTeal/40 hover:text-marbleIvory"
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
};
