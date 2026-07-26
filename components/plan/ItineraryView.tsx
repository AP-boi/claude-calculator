"use client";

import React, { useState } from "react";
import { Itinerary } from "@/lib/types";
import { soundManager } from "@/lib/sound";


interface ItineraryViewProps {
  itinerary: Itinerary;
  onReset: () => void;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({ itinerary, onReset }) => {
  const [openDay, setOpenDay] = useState<number>(1);

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigoDusk via-indigoDusk/90 to-indigoDusk border border-goldLeaf/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-4">
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div className="space-y-1">
            {itinerary.source === "cached" && (
              <span className="inline-block text-[11px] font-mono uppercase bg-goldLeaf/20 border border-goldLeaf/40 text-goldLeaf px-3 py-1 rounded-full mb-2">
                ⚡ Offline Sample Plan
              </span>
            )}
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-marbleIvory">
              {itinerary.destination} <span className="text-marigold">Yatra</span>
            </h2>
            <p className="text-sm text-marbleIvory/70 font-body">
              📅 Best Time to Visit: <span className="text-goldLeaf font-medium">{itinerary.bestTimeToVisit}</span>
            </p>
          </div>

          <div className="bg-black/50 border border-goldLeaf/30 rounded-xl p-4 text-right">
            <span className="text-xs font-mono text-marbleIvory/60 uppercase">Estimated Total Budget</span>
            <div className="text-2xl sm:text-3xl font-mono font-bold text-marigold">
              ₹ {itinerary.totalBudgetINR.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
          <button
            onClick={() => {
              soundManager.playClick();
              window.print();
            }}
            className="px-4 py-2.5 rounded-xl bg-white/10 text-marbleIvory text-xs font-bold hover:bg-white/20 transition-colors flex items-center gap-1.5"
            title="Print or Save Itinerary as PDF"
          >
            <span>🖨️</span>
            <span>Export PDF / Print</span>
          </button>

          <button
            onClick={onReset}
            className="px-4 py-2.5 rounded-xl bg-peacockTeal/20 text-peacockTeal border border-peacockTeal/40 text-xs font-bold hover:bg-peacockTeal/30 transition-colors"
          >
            Plan Another Trip 🗺️
          </button>
        </div>
      </div>

      {/* Day Accordion List */}
      <div className="space-y-4">
        <h3 className="text-xl font-display font-bold text-marbleIvory flex items-center gap-2">
          <span>🗓️</span> Day-by-Day Schedule
        </h3>

        {itinerary.days.map((day) => {
          const isOpen = openDay === day.dayNumber;
          return (
            <div
              key={day.dayNumber}
              className="bg-indigoDusk/80 border border-white/10 rounded-2xl overflow-hidden shadow-lg transition-all"
            >
              {/* Accordion Header */}
              <button
                onClick={() => setOpenDay(isOpen ? 0 : day.dayNumber)}
                className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors focus-visible:ring-2 focus-visible:ring-marigold"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-4">
                  <span className="w-10 h-10 rounded-xl bg-marigold text-indigoDusk font-bold font-mono text-sm flex items-center justify-center">
                    D{day.dayNumber}
                  </span>
                  <div>
                    <h4 className="text-lg font-display font-bold text-marbleIvory">{day.theme}</h4>
                    <span className="text-xs text-marbleIvory/60 font-body">
                      {day.activities.length} Activities planned
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="hidden sm:inline-block font-mono text-xs text-goldLeaf">
                    ₹ {day.estimatedDayCostINR.toLocaleString()}
                  </span>
                  <span className="text-xl text-marbleIvory/60">{isOpen ? "▲" : "▼"}</span>
                </div>
              </button>

              {/* Accordion Content */}
              {isOpen && (
                <div className="p-5 sm:p-6 border-t border-white/10 bg-black/30 space-y-6">
                  {/* Timeline Activities */}
                  <div className="space-y-4">
                    {day.activities.map((act, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-3 rounded-xl bg-indigoDusk/60 border border-white/5">
                        <span className="text-xs font-mono uppercase font-bold text-peacockTeal bg-peacockTeal/10 px-2.5 py-1 rounded-md border border-peacockTeal/20 shrink-0">
                          {act.time}
                        </span>
                        <div className="space-y-1">
                          <h5 className="text-sm font-bold text-marbleIvory">{act.title}</h5>
                          <p className="text-xs text-goldLeaf">📍 {act.location}</p>
                          <p className="text-xs text-marbleIvory/80 leading-relaxed font-body">{act.notes}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Food Chips */}
                  <div className="pt-2">
                    <span className="text-xs font-mono uppercase text-marigold font-semibold block mb-2">
                      🍲 Culinary Highlights:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {day.foodRecommendation.map((food, fIdx) => (
                        <span key={fIdx} className="text-xs bg-marigold/10 border border-marigold/30 text-marigold px-3 py-1 rounded-full font-medium">
                          {food}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Stay & Transport Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        {/* Stay Recommendations */}
        <div className="bg-indigoDusk/80 border border-white/10 rounded-2xl p-6 space-y-4">
          <h4 className="text-base font-display font-bold text-marigold flex items-center gap-2">
            <span>🏨</span> Accommodation Picks
          </h4>
          <div className="space-y-3">
            {itinerary.stayRecommendations.map((stay, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-1">
                <h5 className="text-sm font-bold text-marbleIvory">{stay.name}</h5>
                <div className="flex justify-between items-center text-xs text-marbleIvory/70">
                  <span>{stay.type}</span>
                  <span className="font-mono text-goldLeaf font-semibold">{stay.priceRangeINR}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transport Tips */}
        <div className="bg-indigoDusk/80 border border-white/10 rounded-2xl p-6 space-y-4">
          <h4 className="text-base font-display font-bold text-peacockTeal flex items-center gap-2">
            <span>🚕</span> Transport & Logistics
          </h4>
          <ul className="space-y-2 text-xs text-marbleIvory/85 font-body leading-relaxed">
            {itinerary.transportTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-peacockTeal mt-0.5">✦</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
