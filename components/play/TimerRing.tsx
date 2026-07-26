"use client";

import React, { useEffect, useState, useRef } from "react";

interface TimerRingProps {
  durationSeconds?: number;
  onTimeout: () => void;
  isPaused: boolean;
}

export const TimerRing: React.FC<TimerRingProps> = ({
  durationSeconds = 15,
  onTimeout,
  isPaused,
}) => {
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const startTimeRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const pausedTimeRef = useRef<number>(0);

  useEffect(() => {
    setTimeLeft(durationSeconds);
    startTimeRef.current = null;
    pausedTimeRef.current = 0;

    const tick = (now: number) => {
      if (isPaused) {
        animFrameRef.current = requestAnimationFrame(tick);
        return;
      }

      if (!startTimeRef.current) startTimeRef.current = now;

      const elapsed = (now - startTimeRef.current) / 1000;
      const remaining = Math.max(0, durationSeconds - elapsed);
      setTimeLeft(remaining);

      if (remaining <= 0) {
        onTimeout();
      } else {
        animFrameRef.current = requestAnimationFrame(tick);
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [durationSeconds, isPaused, onTimeout]);

  const pct = (timeLeft / durationSeconds) * 100;
  const strokeDashoffset = 283 - (283 * pct) / 100;

  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
      <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke={timeLeft <= 4 ? "var(--sindoor-maroon)" : "var(--marigold)"}
          strokeWidth="8"
          fill="none"
          strokeDasharray="283"
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-100 ease-linear motion-reduce:hidden"
        />
      </svg>
      <span className="absolute font-mono font-bold text-sm text-marbleIvory">
        {Math.ceil(timeLeft)}s
      </span>
    </div>
  );
};
