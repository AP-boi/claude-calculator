"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { GALLERY_ITEMS } from "@/data/gallery";
import { ERAS } from "@/data/eras";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerDemo: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onTriggerDemo,
}) => {
  const router = useRouter();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery("");
      } else if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navActions = [
    { id: "nav_home", title: "Go to Home Landing Page", subtitle: "Explore overview & Rangoli motif", icon: "🇮🇳", action: () => { router.push("/"); onClose(); } },
    { id: "nav_museum", title: "Go to Digital Museum of India", subtitle: "7 historical eras with voice narration", icon: "🏛️", action: () => { router.push("/museum"); onClose(); } },
    { id: "nav_gallery", title: "Go to Photo Gallery", subtitle: "18 BentoGrid vistas & Lightbox preview", icon: "🖼️", action: () => { router.push("/gallery"); onClose(); } },
    { id: "nav_plan", title: "Go to AI Travel Planner", subtitle: "Customized day-by-day Yatra planner", icon: "🗺️", action: () => { router.push("/plan"); onClose(); } },
    { id: "nav_play", title: "Go to Landmark Guess Quiz", subtitle: "10-question timed mini-game", icon: "🎯", action: () => { router.push("/play"); onClose(); } },
    { id: "act_demo", title: "⚡ Instant Judge Demo Mode", subtitle: "Pre-populate sample plan & quiz state", icon: "⚡", action: () => { onTriggerDemo(); onClose(); } },
  ];

  const filteredNav = navActions.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  const filteredGallery = GALLERY_ITEMS.filter(
    (g) =>
      g.title.toLowerCase().includes(query.toLowerCase()) ||
      g.location.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  const filteredEras = ERAS.filter(
    (e) =>
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.period.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 3);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 px-4"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-xl bg-indigoDusk border border-goldLeaf/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-black/40">
          <span className="text-xl">🔍</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, destination, or era... (ESC to exit)"
            className="w-full bg-transparent text-marbleIvory placeholder-marbleIvory/40 font-body text-sm focus:outline-none"
          />
          <span className="text-[10px] font-mono bg-white/10 text-goldLeaf px-2 py-1 rounded">
            ESC
          </span>
        </div>

        {/* Command Options List */}
        <div className="p-3 overflow-y-auto space-y-4">
          {/* Quick Actions & Navigation */}
          {filteredNav.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase text-marigold px-2">Navigation & Quick Actions</span>
              {filteredNav.map((item) => (
                <button
                  key={item.id}
                  onClick={item.action}
                  className="w-full p-3 rounded-xl flex items-center justify-between text-left hover:bg-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-marigold"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <h4 className="text-sm font-bold text-marbleIvory">{item.title}</h4>
                      <p className="text-xs text-marbleIvory/60">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xs text-peacockTeal font-mono">Select →</span>
                </button>
              ))}
            </div>
          )}

          {/* Historical Eras Match */}
          {filteredEras.length > 0 && (
            <div className="space-y-1 border-t border-white/10 pt-3">
              <span className="text-[10px] font-mono uppercase text-goldLeaf px-2">Museum Historical Eras</span>
              {filteredEras.map((era) => (
                <button
                  key={era.id}
                  onClick={() => {
                    router.push("/museum");
                    onClose();
                  }}
                  className="w-full p-2.5 rounded-xl flex items-center justify-between text-left hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm">🏛️</span>
                    <span className="text-xs font-semibold text-marbleIvory">{era.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-goldLeaf">{era.period}</span>
                </button>
              ))}
            </div>
          )}

          {/* Gallery Vistas Match */}
          {filteredGallery.length > 0 && (
            <div className="space-y-1 border-t border-white/10 pt-3">
              <span className="text-[10px] font-mono uppercase text-peacockTeal px-2">Gallery Photo Vistas</span>
              {filteredGallery.map((g) => (
                <button
                  key={g.id}
                  onClick={() => {
                    router.push("/gallery");
                    onClose();
                  }}
                  className="w-full p-2.5 rounded-xl flex items-center justify-between text-left hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm">📍</span>
                    <span className="text-xs font-semibold text-marbleIvory">{g.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-marbleIvory/60">{g.location}</span>
                </button>
              ))}
            </div>
          )}

          {filteredNav.length === 0 && filteredEras.length === 0 && filteredGallery.length === 0 && (
            <div className="text-center py-8 text-xs text-marbleIvory/50">
              No matching commands or destinations found for &quot;{query}&quot;
            </div>
          )}
        </div>

        {/* Footer shortcuts tip */}
        <div className="p-3 border-t border-white/10 bg-black/40 text-[11px] font-mono text-marbleIvory/50 flex justify-between items-center">
          <span>ProTip: Press <strong>Cmd+K</strong> anywhere to toggle command search</span>
          <span>Chalo Dekhe Bharat</span>
        </div>
      </div>
    </div>
  );
};
