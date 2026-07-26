"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { RangoliMotif } from "@/components/RangoliMotif";
import { AmbientParticles } from "@/components/AmbientParticles";
import { StateExplorer } from "@/components/StateExplorer";


const featureCards = [
  {
    href: "/museum",
    title: "Digital Museum of India",
    tagline: "Journey through 7 glorious historical eras with interactive hotspots and speech narration.",
    icon: "🏛️",
    accent: "border-marigold text-marigold",
    badge: "Snap-Scroll Timeline",
  },
  {
    href: "/gallery",
    title: "Interactive Photo Gallery",
    tagline: "Explore high-resolution cultural vistas, landscapes, and heritage sites across India.",
    icon: "🖼️",
    accent: "border-peacockTeal text-peacockTeal",
    badge: "Bento Grid & Lightbox",
  },
  {
    href: "/plan",
    title: "AI Travel Planner",
    tagline: "Generate customized day-by-day itineraries tailored to your duration, budget, and travel style.",
    icon: "🗺️",
    accent: "border-goldLeaf text-goldLeaf",
    badge: "Powered by AI & Local Fallback",
  },
  {
    href: "/play",
    title: "Landmark Guess Mini-Game",
    tagline: "Test your knowledge of iconic Indian landmarks, earn achievement badges, and beat your best score.",
    icon: "🎯",
    accent: "border-sindoorMaroon text-sindoorMaroon",
    badge: "Timed Quiz & Badges",
  },
];

export default function LandingPage() {

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigoDusk via-indigoDusk/90 to-indigoDusk pt-16 pb-24 px-4 sm:px-6 lg:px-8 border-b border-goldLeaf/20">
        <AmbientParticles />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
          {/* Left Column Text */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-goldLeaf/10 border border-goldLeaf/30 text-goldLeaf text-xs font-mono font-semibold uppercase tracking-wider">
              <span>✦</span> Experience India&apos;s Rich Heritage
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-marbleIvory tracking-tight leading-tight">
              Chalo Dekhe <span className="text-marigold">Bharat!</span>
            </h1>

            <p className="text-lg sm:text-xl text-marbleIvory/80 max-w-2xl font-body leading-relaxed">
              An immersive digital voyage across timeless architecture, vibrant cultures, curated photo galleries,
              intelligent travel planning, and interactive heritage games.
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/museum"
                className="px-6 py-3.5 rounded-lg bg-marigold text-indigoDusk font-bold hover:bg-marigold/90 transition-all shadow-lg hover:shadow-marigold/20 focus-visible:ring-2 focus-visible:ring-marigold"
              >
                Enter Digital Museum →
              </Link>
              <Link
                href="/plan"
                className="px-6 py-3.5 rounded-lg bg-peacockTeal/20 text-peacockTeal border border-peacockTeal/40 font-semibold hover:bg-peacockTeal/30 transition-all"
              >
                Plan Your Yatra 🗺️
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Signature Rangoli Motif */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex-1 flex justify-center items-center relative py-6"
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-72 h-72 rounded-full bg-marigold/10 blur-3xl" />
            </div>
            <RangoliMotif size={320} animate={true} strokeColor="var(--marigold)" />
          </motion.div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-marbleIvory">
            Explore <span className="text-goldLeaf">Five Cultural Deliverables</span>
          </h2>
          <p className="text-marbleIvory/70 max-w-2xl mx-auto text-sm sm:text-base">
            Select an experience below to begin your journey through India&apos;s stories, landmarks, and landscapes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featureCards.map((card, idx) => (
            <motion.div
              key={card.href}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Link
                href={card.href}
                className={`group block h-full p-8 rounded-2xl bg-indigoDusk/80 border border-white/10 hover:border-goldLeaf/40 transition-all hover:shadow-2xl hover:shadow-goldLeaf/5 flex flex-col justify-between`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-4xl">{card.icon}</span>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-marbleIvory/70">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-marbleIvory group-hover:text-marigold transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-marbleIvory/75 text-sm leading-relaxed">{card.tagline}</p>
                </div>

                <div className="pt-6 flex items-center text-sm font-semibold text-peacockTeal group-hover:translate-x-1 transition-transform">
                  Explore Now →
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive State & Cultural Zone Explorer */}
      <StateExplorer />

      {/* Cultural Heritage Banner */}
      <section className="bg-gradient-to-r from-sindoorMaroon/30 via-indigoDusk to-peacockTeal/20 border-y border-white/10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-display font-bold text-marbleIvory">
            Atithi Devo Bhava <span className="text-marigold"> अतिथि देवो भव</span>
          </h2>
          <p className="text-marbleIvory/80 leading-relaxed max-w-2xl mx-auto">
            &quot;The guest is equivalent to God.&quot; Experience India&apos;s living traditions, architectural marvels, and natural wonders with non-intrusive accessibility and offline reliability.
          </p>
          <div className="pt-2">
            <Link
              href="/play"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sindoorMaroon text-marbleIvory font-bold hover:bg-sindoorMaroon/90 transition-colors"
            >
              Play Landmark Quiz 🎯
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

