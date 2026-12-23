'use client';
import { createPhaseGameHook } from '@/hooks/shared/progress/createPhaseGameHook';
import { useArithmeticGameStore } from './arithmeticGameStore';
import { QUESTIONS_PER_GAME } from '@/lib/quiz/constants';

const useBase = createPhaseGameHook(
  useArithmeticGameStore,
  'arithmetic',
  (s) => ({
    score: s.score,
    level: typeof s.level === 'object' && s.level !== null && 'id' in (s.level as object)
      ? (s.level as { id: number }).id
      : 1,
    correctAnswers: s.correct,
    totalAnswers: QUESTIONS_PER_GAME,
  }),
);

export function useArithmeticGame() {
  return useBase();
}
