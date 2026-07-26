"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SiteNav } from "./SiteNav";
import { Footer } from "./Footer";
import { CommandPalette } from "./CommandPalette";
import { OnboardingModal } from "./OnboardingModal";
import jaipurCache from "@/data/cached-itineraries/jaipur.json";
import { triggerConfetti } from "@/lib/confetti";

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const [isCmdOpen, setIsCmdOpen] = useState(false);

  const handleTriggerDemo = () => {
    try {
      // 1. Populate sample itinerary into localStorage
      localStorage.setItem("cdb-last-itinerary", JSON.stringify({ ...jaipurCache, source: "cached" }));

      // 2. Trigger micro-confetti
      triggerConfetti();

      // 3. Navigate to Travel Planner so judge instantly sees populated itinerary
      router.push("/plan");
    } catch {
      // Ignore
    }
  };

  return (
    <>
      <SiteNav
        onOpenCommandPalette={() => setIsCmdOpen(true)}
        onTriggerDemo={handleTriggerDemo}
      />

      <main className="flex-1">{children}</main>

      <Footer />

      <CommandPalette
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        onTriggerDemo={handleTriggerDemo}
      />

      <OnboardingModal onTriggerDemo={handleTriggerDemo} />
    </>
  );
};
