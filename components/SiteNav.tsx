"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { soundManager } from "@/lib/sound";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/museum", label: "Digital Museum" },
  { href: "/gallery", label: "Photo Gallery" },
  { href: "/plan", label: "AI Travel Planner" },
  { href: "/play", label: "Landmark Guess" },
];

interface SiteNavProps {
  onOpenCommandPalette?: () => void;
  onTriggerDemo?: () => void;
}

export const SiteNav: React.FC<SiteNavProps> = ({ onOpenCommandPalette, onTriggerDemo }) => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setIsMuted(soundManager.getMuted());
  }, []);



  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 bg-indigoDusk/90 backdrop-blur-md border-b border-goldLeaf/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold font-display text-marigold tracking-wide focus-visible:rounded"
        >
          <span className="text-2xl">🇮🇳</span>
          <span className="text-marbleIvory">Chalo Dekhe</span>
          <span className="text-marigold">Bharat!</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-peacockTeal/20 text-peacockTeal border-b-2 border-peacockTeal"
                    : "text-marbleIvory/80 hover:text-marigold hover:bg-white/5"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Quick Action Controls: Cmd+K, Sound Toggle & Instant Demo */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const muted = soundManager.toggleMute();
              setIsMuted(muted);
              if (!muted) soundManager.playClick();
            }}
            className="px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/15 text-xs font-mono text-marbleIvory/70 hover:text-marigold transition-colors flex items-center gap-1"
            title={isMuted ? "Unmute sound effects" : "Mute sound effects"}
          >
            <span>{isMuted ? "🔇" : "🔊"}</span>
            <span className="hidden lg:inline">{isMuted ? "Muted" : "Sound"}</span>
          </button>

          <button
            onClick={() => {
              soundManager.playClick();
              onOpenCommandPalette?.();
            }}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/15 text-xs font-mono text-marbleIvory/70 hover:text-goldLeaf hover:border-goldLeaf/40 transition-colors"
            title="Press Cmd+K or Ctrl+K to search"
          >
            <span>🔍</span>
            <span>Search</span>
            <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-goldLeaf font-bold">
              ⌘K
            </span>
          </button>

          <button
            onClick={() => {
              soundManager.playCorrect();
              onTriggerDemo?.();
            }}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-marigold to-goldLeaf text-indigoDusk font-bold text-xs hover:opacity-90 transition-all shadow-md flex items-center gap-1"
            title="Instant Demo Mode for Judges"
          >
            <span>⚡</span>
            <span className="hidden sm:inline">Instant</span> Demo
          </button>
        </div>


        {/* Mobile Hamburger Button */}

        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md text-marbleIvory hover:text-marigold hover:bg-white/10 focus:outline-none"
            aria-expanded={isOpen}
            aria-label="Toggle Navigation Menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay & Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-indigoDusk/95 backdrop-blur-lg flex flex-col pt-20 px-6 space-y-4 border-t border-goldLeaf/20">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-3 rounded-lg text-lg font-medium transition-colors ${
                    isActive
                      ? "bg-peacockTeal/20 text-peacockTeal font-semibold border-l-4 border-peacockTeal"
                      : "text-marbleIvory/90 hover:text-marigold hover:bg-white/5"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
