'use client';
import { useState, useCallback, useMemo } from 'react';
import { useQuizSession } from '@/lib/quiz/useQuizSession';
import { QUESTIONS_PER_GAME } from '@/lib/quiz/constants';
import { shuffle } from '@/lib/utils';
import {
  TRIVIA_CAT_QUESTIONS,
  type TriviaCatCategory,
  type TriviaCatDifficulty,
  type TriviaCatQuestion,
} from './data/trivia-categories';

export function useTriviaCategoriesGame() {
  const { phase, current, begin, answer, reset } = useQuizSession<TriviaCatQuestion>('trivia-categories');
  const [category, setCategory] = useState<TriviaCatCategory | null>(null);
  const [difficulty, setDifficulty] = useState<TriviaCatDifficulty>('בינוני');
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);

  // Every question lists its right answer first, so the buttons are shuffled — once per question.
  const choices = useMemo(
    () => (current ? shuffle(current.answers.map((_, i) => String(i))) : []),
    [current],
  );
  const correctLabel = current ? String(current.correctIndex) : '';

  const startGame = useCallback((cat: TriviaCatCategory, diff: TriviaCatDifficulty) => {
    setCategory(cat);
    setDifficulty(diff);
    setStreak(0);
    setMaxStreak(0);
    const pool = TRIVIA_CAT_QUESTIONS.filter(q => q.category === cat && q.difficulty === diff);
    begin(shuffle(pool).slice(0, QUESTIONS_PER_GAME));
  }, [begin]);

  const selectAnswer = useCallback((idxStr: string) => {
    if (!current) return;
    const correct = Number(idxStr) === current.correctIndex;
    answer(idxStr, correct);
    if (correct) {
      setStreak(s => {
        const next = s + 1;
        setMaxStreak(m => Math.max(m, next));
        return next;
      });
    } else {
      setStreak(0);
    }
  }, [current, answer]);

  const restart = useCallback(() => {
    if (!category) return;
    setStreak(0);
    setMaxStreak(0);
    const pool = TRIVIA_CAT_QUESTIONS.filter(q => q.category === category && q.difficulty === difficulty);
    reset(shuffle(pool).slice(0, QUESTIONS_PER_GAME));
  }, [category, difficulty, reset]);

  return {
    phase,
    current,
    choices,
    correctLabel,
    category,
    difficulty,
    streak,
    maxStreak,
    startGame,
    selectAnswer,
    restart,
  };
}
