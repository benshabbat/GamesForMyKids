'use client';
import { NIKUD_QUESTIONS } from '@/lib/quiz/data/nikud';
import { createAnswerOptionsQuizHook } from '@/lib/quiz/createAnswerOptionsQuizHook';

export const useNikudGame = createAnswerOptionsQuizHook({
  gameType: 'nikud',
  questions: NIKUD_QUESTIONS,
  getAnswer: (q) => q.answer,
});
