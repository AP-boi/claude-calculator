"use client";

import React, { useState } from "react";
import Link from "next/link";
import { soundManager } from "@/lib/sound";

interface RegionInfo {
  id: string;
  name: string;
  tagline: string;
  states: string;
  mustVisit: string[];
  delicacies: string[];
  sampleQuery: string;
  badgeColor: string;
  emoji: string;
}

const REGIONS: RegionInfo[] = [
  {
    id: "north",
    name: "Northern Crown",
    tagline: "Snow peaks, ancient spiritual ghats & Mughal grandeur",
    states: "Jammu & Kashmir, Ladakh, Himachal, Punjab, Rajasthan, UP",
    mustVisit: ["Taj Mahal & Agra Fort", "Pangong Tso Ladakh", "Golden Temple Amritsar", "Varanasi Ghats"],
    delicacies: ["Dal Makhani", "Rajasthani Laal Maas", "Banarasi Paan"],
    sampleQuery: "Jaipur",
    badgeColor: "border-marigold text-marigold bg-marigold/10",
    emoji: "🏔️",
  },
  {
    id: "south",
    name: "Southern Sanctuary",
    tagline: "Living Chola temples, serene backwaters & spicy aromas",
    states: "Kerala, Tamil Nadu, Karnataka, Andhra Pradesh, Telangana",
    mustVisit: ["Kerala Houseboats Alleppey", "Hampi Stone Chariot", "Madurai Meenakshi Temple"],
    delicacies: ["Hyderabadi Dum Biryani", "Crispy Masala Dosa", "Filter Coffee"],
    sampleQuery: "Kerala",
    badgeColor: "border-peacockTeal text-peacockTeal bg-peacockTeal/10",
    emoji: "🌴",
  },
  {
    id: "west",
    name: "Western Horizon",
    tagline: "Deserts of gold, royal palaces & vibrant sea coasts",
    states: "Gujarat, Maharashtra, Goa, Rajasthan",
    mustVisit: ["White Rann of Kutch", "Jaisalmer Fort", "Ajanta & Ellora Caves", "Gateway of India"],
    delicacies: ["Gujarati Dhokla & Fafda", "Vada Pav", "Goan Fish Curry"],
    sampleQuery: "Jaisalmer",
    badgeColor: "border-goldLeaf text-goldLeaf bg-goldLeaf/10",
    emoji: "🏜️",
  },
  {
    id: "east",
    name: "Eastern Heritage",
    tagline: "Artistic pandals, terracotta temples & tea valleys",
    states: "West Bengal, Odisha, Bihar, Jharkhand",
    mustVisit: ["Victoria Memorial Kolkata", "Konark Sun Temple", "Sanchi & Nalanda Ruins"],
    delicacies: ["Kolkata Rasgulla", "Puri Abhada Prasad", "Litti Chokha"],
    sampleQuery: "Varanasi",
    badgeColor: "border-sindoorMaroon text-sindoorMaroon bg-sindoorMaroon/10",
    emoji: "🐯",
  },
  {
    id: "neast",
    name: "North-Eastern Dawn",
    tagline: "Double-decker living root bridges & mist-shrouded hills",
    states: "Meghalaya, Assam, Sikkim, Arunachal, Nagaland, Manipur",
    mustVisit: ["Cherrapunji Root Bridges", "Kaziranga Rhino Sanctuary", "Tawang Monastery"],
    delicacies: ["Assam Masor Tenga", "Nagaland Smoked Pork", "Steamed Momos"],
    sampleQuery: "Sikkim",
    badgeColor: "border-emerald-400 text-emerald-400 bg-emerald-400/10",
    emoji: "🌿",
  },
];

export const StateExplorer: React.FC = () => {
  const [activeRegion, setActiveRegion] = useState<RegionInfo>(REGIONS[0]);

  const handleSelect = (r: RegionInfo) => {
    soundManager.playClick();
    setActiveRegion(r);
  };

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-goldLeaf bg-goldLeaf/10 px-3 py-1 rounded-full border border-goldLeaf/30">
          <span>🗺️</span> Interactive Cultural Map
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-marbleIvory">
          Explore Bharat by Cultural Zone
        </h2>
        <p className="text-sm text-marbleIvory/70 max-w-xl mx-auto font-body">
          Select a regional corridor below to discover iconic heritage landmarks, traditional delicacies, and pre-curated itineraries.
        </p>
      </div>

      {/* Region Selector Tabs */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
        {REGIONS.map((r) => {
          const isSelected = r.id === activeRegion.id;
          return (
            <button
              key={r.id}
              onClick={() => handleSelect(r)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 border ${
                isSelected
                  ? `${r.badgeColor} shadow-lg scale-105 border-2`
                  : "bg-white/5 border-white/10 text-marbleIvory/70 hover:bg-white/10 hover:text-marbleIvory"
              }`}
            >
              <span>{r.emoji}</span>
              <span>{r.name}</span>
            </button>
          );
        })}
      </div>

      {/* Region Detail Card */}
      <div className="bg-indigoDusk/80 border border-goldLeaf/30 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl space-y-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <span className={`inline-block text-[11px] font-mono font-bold px-2.5 py-0.5 rounded ${activeRegion.badgeColor}`}>
              {activeRegion.name}
            </span>
            <h3 className="text-2xl font-display font-bold text-marbleIvory flex items-center gap-2">
              <span>{activeRegion.emoji}</span> {activeRegion.tagline}
            </h3>
            <p className="text-xs text-marbleIvory/60 font-mono">States: {activeRegion.states}</p>
          </div>

          <Link
            href={`/plan?dest=${encodeURIComponent(activeRegion.sampleQuery)}`}
            onClick={() => soundManager.playClick()}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-marigold to-goldLeaf text-indigoDusk font-bold text-xs hover:opacity-90 transition-all shadow-md self-start md:self-auto text-center"
          >
            Plan {activeRegion.sampleQuery} Trip →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Must Visit Landmarks */}
          <div className="space-y-3 bg-black/30 p-4 rounded-xl border border-white/5">
            <h4 className="text-xs font-mono uppercase text-marigold font-bold flex items-center gap-1.5">
              <span>🏰</span> Iconic Landmarks
            </h4>
            <ul className="space-y-2 text-xs text-marbleIvory/80">
              {activeRegion.mustVisit.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-peacockTeal">✦</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Iconic Delicacies */}
          <div className="space-y-3 bg-black/30 p-4 rounded-xl border border-white/5">
            <h4 className="text-xs font-mono uppercase text-goldLeaf font-bold flex items-center gap-1.5">
              <span>🍲</span> Famous Flavors & Delicacies
            </h4>
            <ul className="space-y-2 text-xs text-marbleIvory/80">
              {activeRegion.delicacies.map((food, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-marigold">✦</span> {food}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
