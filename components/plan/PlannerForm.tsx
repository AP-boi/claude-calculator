"use client";

import React, { useState } from "react";

const popularDestinations = [
  "Jaipur",
  "Kerala",
  "Varanasi",
  "Hampi",
  "Goa",
  "Ladakh",
  "Udaipur",
  "Agra",
  "Rishikesh",
  "Darjeeling",
  "Amritsar",
  "Munnar",
  "Kolkata",
  "Jaisalmer",
  "Madurai",
];

interface PlannerFormProps {
  onSubmit: (data: {
    destination: string;
    days: number;
    budget: "budget" | "mid-range" | "luxury";
    travelers: "solo" | "couple" | "family" | "friends";
  }) => void;
  isLoading: boolean;
}

export const PlannerForm: React.FC<PlannerFormProps> = ({ onSubmit, isLoading }) => {
  const [destination, setDestination] = useState("Jaipur");
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState<"budget" | "mid-range" | "luxury">("mid-range");
  const [travelers, setTravelers] = useState<"solo" | "couple" | "family" | "friends">("couple");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    onSubmit({ destination: destination.trim(), days, budget, travelers });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-indigoDusk/90 border border-goldLeaf/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 max-w-3xl mx-auto backdrop-blur-md"
    >
      <div className="space-y-2">
        <label htmlFor="destination" className="block text-xs font-mono uppercase text-marigold tracking-wider font-semibold">
          📍 Destination in India
        </label>
        <input
          id="destination"
          type="text"
          list="destination-list"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="e.g. Jaipur, Kerala, Varanasi, Hampi..."
          required
          className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/20 text-marbleIvory placeholder-marbleIvory/40 focus:border-marigold focus:outline-none focus:ring-2 focus:ring-marigold/30 text-base font-body"
        />
        <datalist id="destination-list">
          {popularDestinations.map((dest) => (
            <option key={dest} value={dest} />
          ))}
        </datalist>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Days Stepper */}
        <div className="space-y-2">
          <label className="block text-xs font-mono uppercase text-goldLeaf tracking-wider font-semibold">
            🗓️ Trip Duration (Days)
          </label>
          <div className="flex items-center justify-between bg-black/40 border border-white/20 rounded-xl p-1.5">
            <button
              type="button"
              onClick={() => setDays(Math.max(1, days - 1))}
              className="w-10 h-10 rounded-lg bg-white/10 text-marbleIvory font-bold hover:bg-marigold hover:text-indigoDusk transition-colors"
            >
              -
            </button>
            <span className="font-mono text-lg font-bold text-marbleIvory">{days} Days</span>
            <button
              type="button"
              onClick={() => setDays(Math.min(10, days + 1))}
              className="w-10 h-10 rounded-lg bg-white/10 text-marbleIvory font-bold hover:bg-marigold hover:text-indigoDusk transition-colors"
            >
              +
            </button>
          </div>
        </div>

        {/* Budget Tier */}
        <div className="space-y-2 sm:col-span-2">
          <label className="block text-xs font-mono uppercase text-peacockTeal tracking-wider font-semibold">
            💰 Budget Tier
          </label>
          <div className="grid grid-cols-3 gap-2 bg-black/40 p-1 rounded-xl border border-white/20">
            {(["budget", "mid-range", "luxury"] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setBudget(tier)}
                className={`py-2 rounded-lg text-xs font-semibold capitalize transition-all ${
                  budget === tier
                    ? "bg-peacockTeal text-indigoDusk font-bold shadow-md"
                    : "text-marbleIvory/70 hover:text-marbleIvory"
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Traveler Type */}
      <div className="space-y-2">
        <label className="block text-xs font-mono uppercase text-goldLeaf tracking-wider font-semibold">
          👥 Traveler Group
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-black/40 p-1 rounded-xl border border-white/20">
          {(["solo", "couple", "family", "friends"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTravelers(type)}
              className={`py-2.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                travelers === type
                  ? "bg-marigold text-indigoDusk font-bold shadow-md"
                  : "text-marbleIvory/70 hover:text-marbleIvory"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-4 rounded-xl bg-gradient-to-r from-marigold via-goldLeaf to-peacockTeal text-indigoDusk font-bold text-base hover:opacity-90 transition-all shadow-xl hover:shadow-marigold/20 focus-visible:ring-2 focus-visible:ring-marigold"
      >
        {isLoading ? "Generating Intelligent Yatra..." : "Generate AI Travel Itinerary ✨"}
      </button>
    </form>
  );
};
