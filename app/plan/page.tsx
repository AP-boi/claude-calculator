"use client";

import React, { useState, useEffect } from "react";
import { Itinerary } from "@/lib/types";
import { PlannerForm } from "@/components/plan/PlannerForm";
import { ItineraryView } from "@/components/plan/ItineraryView";
import { LoadingState, ErrorState } from "@/components/plan/PlannerStates";

export default function PlanPage() {
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentSearch, setCurrentSearch] = useState<{
    destination: string;
    days: number;
    budget: "budget" | "mid-range" | "luxury";
    travelers: "solo" | "couple" | "family" | "friends";
  } | null>(null);

  // Restore cached itinerary from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cdb-last-itinerary");
      if (saved) {
        setItinerary(JSON.parse(saved));
      }
    } catch {
      console.warn("Failed to load saved itinerary from localStorage");
    }
  }, []);

  const handleGenerate = async (data: {
    destination: string;
    days: number;
    budget: "budget" | "mid-range" | "luxury";
    travelers: "solo" | "couple" | "family" | "friends";
  }) => {
    setIsLoading(true);
    setError(null);
    setCurrentSearch(data);

    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Failed to generate itinerary.");
      }

      setItinerary(json);
      localStorage.setItem("cdb-last-itinerary", JSON.stringify(json));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  };


  const handleQuickPick = (dest: string) => {
    handleGenerate({
      destination: dest,
      days: dest === "Kerala" ? 5 : dest === "Varanasi" ? 2 : 3,
      budget: "mid-range",
      travelers: "couple",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header Banner */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-goldLeaf/10 border border-goldLeaf/30 text-goldLeaf text-xs font-mono font-semibold uppercase tracking-wider">
          <span>🗺️</span> Intelligent Yatra Customizer
        </div>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-marbleIvory tracking-tight">
          AI Travel <span className="text-goldLeaf">Planner</span>
        </h1>
        <p className="text-sm sm:text-base text-marbleIvory/75 max-w-2xl mx-auto font-body">
          Generate bespoke day-by-day itineraries across India with activity schedules, authentic dining recommendations, transport logistics, and budget estimates.
        </p>
      </div>

      {/* Main View Logic */}
      {isLoading ? (
        <LoadingState destination={currentSearch?.destination || "Destination"} />
      ) : error ? (
        <ErrorState
          error={error}
          onRetry={() => currentSearch && handleGenerate(currentSearch)}
          onSelectQuickPick={handleQuickPick}
        />
      ) : itinerary ? (
        <ItineraryView itinerary={itinerary} onReset={() => setItinerary(null)} />
      ) : (
        <PlannerForm onSubmit={handleGenerate} isLoading={isLoading} />
      )}
    </div>
  );
}
