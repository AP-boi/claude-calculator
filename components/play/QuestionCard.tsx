"use client";

import React, { useEffect } from "react";
import { QuizQuestion } from "@/lib/types";
import { CommonsImage } from "@/components/CommonsImage";
import { TimerRing } from "./TimerRing";

interface QuestionCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  score: number;
  streak: number;
  selectedOption: number | null;
  onSelectOption: (optionIdx: number) => void;
  onNextQuestion: () => void;
  onTimeout: () => void;
  isAnswered: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
  score,
  streak,
  selectedOption,
  onSelectOption,
  onNextQuestion,
  onTimeout,
  isAnswered,
}) => {
  // Hotkey support (1, 2, 3, 4)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnswered) {
        if (e.key === "Enter" || e.key === " ") {
          onNextQuestion();
        }
        return;
      }
      if (e.key === "1") onSelectOption(0);
      if (e.key === "2") onSelectOption(1);
      if (e.key === "3") onSelectOption(2);
      if (e.key === "4") onSelectOption(3);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAnswered, onSelectOption, onNextQuestion]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-indigoDusk/80 border border-goldLeaf/30 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
        <div className="space-y-1">
          <span className="text-xs font-mono text-goldLeaf uppercase">
            Question {questionNumber} of {totalQuestions}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono bg-white/10 text-marbleIvory px-3 py-1 rounded-full">
              Score: <strong className="text-marigold">{score}</strong>
            </span>
            {streak >= 3 && (
              <span className="text-xs font-mono bg-peacockTeal/20 border border-peacockTeal/40 text-peacockTeal px-3 py-1 rounded-full animate-pulse">
                🔥 {streak} Streak Bonus!
              </span>
            )}
          </div>
        </div>

        {/* 15s Timer Ring */}
        <TimerRing durationSeconds={15} onTimeout={onTimeout} isPaused={isAnswered} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Cropped Landmark Visual */}
        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-goldLeaf/30 shadow-2xl bg-black h-72 sm:h-80">
          <div
            className="w-full h-full transition-transform duration-700"
            style={{
              transform: isAnswered ? "scale(1)" : `scale(${question.crop.scale})`,
              transformOrigin: `${question.crop.x}% ${question.crop.y}%`,
            }}
          >
            <CommonsImage
              imageId={question.imageId}
              alt={question.question}
              priority={true}
              showAttribution={isAnswered}
              aspectRatio="100%"
              className="w-full h-full object-cover"
            />
          </div>
          {!isAnswered && (
            <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-goldLeaf">
              🔍 Zoomed View
            </div>
          )}
        </div>

        {/* Right Column: Question & 4 Choice Buttons */}
        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-2xl font-display font-bold text-marbleIvory leading-snug">
            {question.question}
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {question.options.map((option, idx) => {
              let btnStyle = "bg-indigoDusk/80 border-white/10 text-marbleIvory/90 hover:border-goldLeaf/50";
              if (isAnswered) {
                if (idx === question.answerIndex) {
                  btnStyle = "bg-peacockTeal/30 border-peacockTeal text-peacockTeal font-bold ring-2 ring-peacockTeal";
                } else if (selectedOption === idx) {
                  btnStyle = "bg-sindoorMaroon/30 border-sindoorMaroon text-sindoorMaroon font-bold";
                } else {
                  btnStyle = "bg-indigoDusk/40 border-white/5 text-marbleIvory/40 opacity-50";
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => !isAnswered && onSelectOption(idx)}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-xl border text-left text-sm font-medium transition-all flex items-center justify-between focus-visible:ring-2 focus-visible:ring-marigold ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-white/10 font-mono text-xs font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span>{option}</span>
                  </div>
                  {isAnswered && idx === question.answerIndex && <span>✓</span>}
                  {isAnswered && selectedOption === idx && idx !== question.answerIndex && <span>✕</span>}
                </button>
              );
            })}
          </div>

          {/* Fun Fact & Next Button */}
          {isAnswered && (
            <div className="space-y-4 pt-2 animate-fadeIn">
              <div className="p-4 rounded-xl bg-goldLeaf/10 border border-goldLeaf/30 text-marbleIvory space-y-1">
                <span className="text-xs font-mono font-bold text-goldLeaf uppercase">💡 Fun Fact</span>
                <p className="text-xs font-body leading-relaxed text-marbleIvory/90">{question.funFact}</p>
              </div>

              <button
                onClick={onNextQuestion}
                className="w-full py-3.5 rounded-xl bg-marigold text-indigoDusk font-bold hover:bg-marigold/90 transition-colors shadow-lg"
              >
                Next Question →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
