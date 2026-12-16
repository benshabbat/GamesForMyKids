'use client';
import { DIVISION_QUESTIONS } from '@/lib/quiz/data/division';
import { createAnswerOptionsQuizHook } from '@/lib/quiz/createAnswerOptionsQuizHook';

export const useDivisionGame = createAnswerOptionsQuizHook({
  gameType: 'division',
  questions: DIVISION_QUESTIONS,
  getAnswer: (q) => String(q.quotient),
});
