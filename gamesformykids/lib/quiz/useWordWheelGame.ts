'use client';
import { WORD_WHEEL_QUESTIONS } from '@/lib/quiz/data/word-wheel';
import { createAnswerOptionsQuizHook } from '@/lib/quiz/createAnswerOptionsQuizHook';

export const useWordWheelGame = createAnswerOptionsQuizHook({
  gameType: 'word-wheel',
  questions: WORD_WHEEL_QUESTIONS,
  getAnswer: (q) => q.answer,
});
