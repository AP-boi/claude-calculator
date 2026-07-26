import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-indigoDusk border-t border-goldLeaf/20 text-marbleIvory/70 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="font-display text-lg text-marigold font-bold">Chalo Dekhe Bharat!</h2>
          <p className="text-xs text-marbleIvory/60 mt-1">
            Celebrating the rich heritage, vibrant culture, and timeless landscapes of India.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <Link href="/museum" className="hover:text-goldLeaf transition-colors">
            Digital Museum
          </Link>
          <Link href="/gallery" className="hover:text-goldLeaf transition-colors">
            Photo Gallery
          </Link>
          <Link href="/plan" className="hover:text-goldLeaf transition-colors">
            AI Travel Planner
          </Link>
          <Link href="/play" className="hover:text-goldLeaf transition-colors">
            Landmark Guess
          </Link>
        </div>

        <div className="text-xs text-marbleIvory/50">
          Built with Next.js 14 & Tailwind CSS · Public Domain / CC Media via Wikimedia Commons
        </div>
      </div>
    </footer>
  );
};
