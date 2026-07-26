"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export type SpeechState = "idle" | "playing" | "paused" | "done";

export function useSpeech(text: string) {
  const [state, setState] = useState<SpeechState>("idle");
  const [progress, setProgress] = useState(0); // 0 to 100
  const [isSupported, setIsSupported] = useState(false);

  const sentencesRef = useRef<string[]>([]);
  const currentSentenceIdx = useRef(0);
  const isCancelledRef = useRef(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setIsSupported(true);
    }
  }, []);

  const cancel = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    isCancelledRef.current = true;
    window.speechSynthesis.cancel();
    setState("idle");
    setProgress(0);
  }, []);

  // Split narrative into sentence queue for Chrome stability
  const speakNextSentence = useCallback(() => {
    if (
      isCancelledRef.current ||
      currentSentenceIdx.current >= sentencesRef.current.length ||
      typeof window === "undefined"
    ) {
      if (!isCancelledRef.current && currentSentenceIdx.current >= sentencesRef.current.length) {
        setState("done");
        setProgress(100);
      }
      return;
    }

    const sentence = sentencesRef.current[currentSentenceIdx.current];
    const utterance = new SpeechSynthesisUtterance(sentence);

    // Voice selection: prefer en-IN
    const voices = window.speechSynthesis.getVoices();
    const indianVoice = voices.find(
      (v) => v.lang.includes("en-IN") || v.name.toLowerCase().includes("india")
    );
    if (indianVoice) utterance.voice = indianVoice;
    utterance.rate = 0.95;

    utterance.onend = () => {
      if (isCancelledRef.current) return;
      currentSentenceIdx.current += 1;
      const pct = Math.min(
        100,
        Math.round((currentSentenceIdx.current / sentencesRef.current.length) * 100)
      );
      setProgress(pct);
      speakNextSentence();
    };

    utterance.onerror = () => {
      if (isCancelledRef.current) return;
      currentSentenceIdx.current += 1;
      speakNextSentence();
    };

    window.speechSynthesis.speak(utterance);
  }, []);

  const speak = useCallback(() => {
    if (!isSupported || !text) return;
    cancel();

    // Prepare sentence queue
    const sentences = text
      .split(/(?<=[.?!])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    sentencesRef.current = sentences;
    currentSentenceIdx.current = 0;
    isCancelledRef.current = false;

    setState("playing");
    setProgress(0);

    // Handle Chrome voices async load
    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        speakNextSentence();
      };
    }
    speakNextSentence();
  }, [isSupported, text, cancel, speakNextSentence]);

  const pause = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setState("paused");
    }
  }, []);

  const resume = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setState("playing");
    } else if (state === "idle" || state === "done") {
      speak();
    }
  }, [state, speak]);

  // Clean up on text change or unmount
  useEffect(() => {
    cancel();
    return () => {
      cancel();
    };
  }, [text, cancel]);

  return {
    state,
    progress,
    isSupported,
    speak,
    pause,
    resume,
    cancel,
  };
}
