'use client';
import { createPhaseGameHook } from '@/hooks/shared/progress/createPhaseGameHook';
import { useMultiplicationGameStore } from './multiplicationGameStore';
import { MIXED_LEVEL, QUESTIONS_PER_LEVEL } from './data/tables';

/** The ×10 table is the last single table, so the mixed round counts as the level after it. */
const MIXED_LEVEL_RANK = 11;

export const useMultiplicationGame = createPhaseGameHook(
  useMultiplicationGameStore,
  'multiplication',
  (s) => ({
    score: s.score,
    level: s.level === MIXED_LEVEL ? MIXED_LEVEL_RANK : s.level,
    correctAnswers: s.correct,
    totalAnswers: QUESTIONS_PER_LEVEL,
  }),
);
