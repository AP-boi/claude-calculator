"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import quizQuestionsData from "@/data/quiz-questions.json";
import { QuizQuestion } from "@/lib/types";
import { useGameStore } from "@/lib/stores";
import { QuestionCard } from "./QuestionCard";
import { SummaryScreen } from "./SummaryScreen";
import { soundManager } from "@/lib/sound";
import { triggerConfetti } from "@/lib/confetti";


const ALL_QUESTIONS = quizQuestionsData as QuizQuestion[];

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const GameScreen: React.FC = () => {
  const { score, streak, bestScore, achievements, recordScore, unlockAchievement, resetGame } =
    useGameStore();

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  const startTimeRef = useRef<number>(Date.now());
  const totalAnswerTimeRef = useRef<number>(0);

  // Initialize round with 10 shuffled questions
  const startNewRound = useCallback(() => {
    resetGame();
    const shuffled = shuffleArray(ALL_QUESTIONS).slice(0, 10);
    setQuestions(shuffled);
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setIsFinished(false);
    startTimeRef.current = Date.now();
    totalAnswerTimeRef.current = 0;
  }, [resetGame]);

  useEffect(() => {
    startNewRound();
  }, [startNewRound]);

  // Pause timer when tab is hidden
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);


  const handleSelectOption = (optionIdx: number) => {
    if (isAnswered || currentIdx >= questions.length) return;

    const currentQ = questions[currentIdx];
    setSelectedOption(optionIdx);
    setIsAnswered(true);

    const elapsedSec = (Date.now() - startTimeRef.current) / 1000;
    totalAnswerTimeRef.current += elapsedSec;

    const isCorrect = optionIdx === currentQ.answerIndex;

    if (isCorrect) {
      soundManager.playCorrect();
      setCorrectCount((prev) => prev + 1);
      const remainingSec = Math.max(0, 15 - elapsedSec);
      const timeBonus = Math.round(remainingSec * 10);
      const streakBonus = streak >= 2 ? 50 : 0;
      const points = 100 + timeBonus + streakBonus;
      recordScore(points, true);
    } else {
      soundManager.playWrong();
      recordScore(0, false);
    }
  };

  const handleTimeout = () => {
    if (isAnswered) return;
    soundManager.playWrong();
    setIsAnswered(true);
    setSelectedOption(-1); // Timeout marked as wrong
    recordScore(0, false);
  };

  const handleNextQuestion = () => {
    soundManager.playClick();
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      startTimeRef.current = Date.now();
    } else {
      // Evaluate achievements at end of round
      soundManager.playFanfare();
      triggerConfetti();
      unlockAchievement({
        id: "first_steps",
        title: "First Steps",
        description: "Completed your first Landmark Guess quiz round!",
        icon: "🚩",
      });

      const finalCorrect = correctCount + (selectedOption === questions[currentIdx]?.answerIndex ? 1 : 0);
      if (finalCorrect >= 7) {
        unlockAchievement({
          id: "heritage_explorer",
          title: "Heritage Explorer",
          description: "Scored 70% or higher in a landmark round!",
          icon: "🏛️",
        });
      }
      if (finalCorrect === 10) {
        unlockAchievement({
          id: "flawless_yatra",
          title: "Flawless Yatra",
          description: "Achieved a 100% perfect score in a round!",
          icon: "👑",
        });
      }

      const avgTime = totalAnswerTimeRef.current / Math.max(1, questions.length);
      if (avgTime < 5) {
        unlockAchievement({
          id: "speed_darshan",
          title: "Speed Darshan",
          description: "Answered questions in under 5 seconds on average!",
          icon: "⚡",
        });
      }

      setIsFinished(true);
    }
  };

  if (questions.length === 0) return null;

  if (isFinished) {
    return (
      <SummaryScreen
        score={score}
        bestScore={bestScore}
        correctAnswers={correctCount}
        totalQuestions={questions.length}
        achievements={achievements}
        onPlayAgain={startNewRound}
      />
    );
  }

  const currentQ = questions[currentIdx];

  return (
    <QuestionCard
      question={currentQ}
      questionNumber={currentIdx + 1}
      totalQuestions={questions.length}
      score={score}
      streak={streak}
      selectedOption={selectedOption}
      onSelectOption={handleSelectOption}
      onNextQuestion={handleNextQuestion}
      onTimeout={handleTimeout}
      isAnswered={isAnswered || isTabHidden}
    />
  );
};

