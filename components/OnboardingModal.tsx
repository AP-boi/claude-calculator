"use client";

import React, { useState, useEffect } from "react";
import { triggerConfetti } from "@/lib/confetti";

interface OnboardingModalProps {
  onTriggerDemo: () => void;
}

const tourSteps = [
  {
    step: 1,
    title: "🏛️ Digital Museum of India",
    highlight: "Snap-Scroll & Web Speech Voice Narration",
    body: "Experience 7 glorious historical eras (Indus Valley to Living Heritage) with snap-scroll wings, interactive image hotspots, and voice narration powered by the Web Speech API.",
  },
  {
    step: 2,
    title: "🖼️ Interactive Photo Gallery",
    highlight: "BentoGrid Vistas & Zero CLS Pipeline",
    body: "Explore high-resolution cultural vistas organized in an asymmetric BentoGrid layout with category filtering, full-screen lightbox previews, and Wikimedia Commons attribution.",
  },
  {
    step: 3,
    title: "🗺️ AI Travel Planner & 🎯 Landmark Quiz",
    highlight: "Zod Schema Validation & Instant Demo Mode",
    body: "Generate custom day-by-day Yatra itineraries with automatic offline cached fallbacks, or test your knowledge in the 15-second timed Landmark Guess quiz!",
  },
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onTriggerDemo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem("cdb-onboarding-dismissed");
      if (!dismissed) {
        setIsOpen(true);
      }
    } catch {
      // Ignore
    }
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    try {
      localStorage.setItem("cdb-onboarding-dismissed", "true");
    } catch {
      // Ignore
    }
  };

  const handleInstantDemo = () => {
    triggerConfetti();
    onTriggerDemo();
    handleDismiss();
  };

  if (!isOpen) return null;

  const currentStep = tourSteps[stepIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-lg bg-indigoDusk border border-goldLeaf/50 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 text-center">
        {/* Header Badge */}
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-goldLeaf bg-goldLeaf/10 px-3 py-1 rounded-full border border-goldLeaf/30">
            <span>🏆</span> Hackathon Judge Welcome Tour ({stepIdx + 1}/3)
          </div>
          <button
            onClick={handleDismiss}
            className="text-xs text-marbleIvory/60 hover:text-marbleIvory font-mono"
            aria-label="Skip tour"
          >
            Skip Tour ✕
          </button>
        </div>

        {/* Step Content */}
        <div className="space-y-3 py-2">
          <h3 className="text-2xl font-display font-bold text-marbleIvory">{currentStep.title}</h3>
          <span className="inline-block text-xs font-mono text-peacockTeal font-bold bg-peacockTeal/10 px-3 py-1 rounded-md">
            {currentStep.highlight}
          </span>
          <p className="text-sm text-marbleIvory/80 leading-relaxed font-body pt-2">{currentStep.body}</p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <div className="flex gap-3">
            {stepIdx > 0 && (
              <button
                onClick={() => setStepIdx((prev) => prev - 1)}
                className="flex-1 py-3 rounded-xl bg-white/10 text-marbleIvory text-xs font-bold hover:bg-white/20 transition-colors"
              >
                ← Previous
              </button>
            )}

            {stepIdx < tourSteps.length - 1 ? (
              <button
                onClick={() => setStepIdx((prev) => prev + 1)}
                className="flex-1 py-3 rounded-xl bg-marigold text-indigoDusk text-xs font-bold hover:bg-marigold/90 transition-colors shadow-lg"
              >
                Next Step →
              </button>
            ) : (
              <button
                onClick={handleDismiss}
                className="flex-1 py-3 rounded-xl bg-peacockTeal text-indigoDusk text-xs font-bold hover:bg-peacockTeal/90 transition-colors shadow-lg"
              >
                Start Exploring! 🚀
              </button>
            )}
          </div>

          <button
            onClick={handleInstantDemo}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-sindoorMaroon via-marigold to-peacockTeal text-indigoDusk font-bold text-xs hover:opacity-95 transition-all shadow-xl"
          >
            ⚡ Launch Instant Demo Mode (Populate Sample State)
          </button>
        </div>
      </div>
    </div>
  );
};
