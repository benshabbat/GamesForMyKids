'use client';
import { PHONICS_QUESTIONS } from '@/lib/quiz/data/phonics';
import { createAnswerOptionsQuizHook } from '@/lib/quiz/createAnswerOptionsQuizHook';

export const usePhonicsGame = createAnswerOptionsQuizHook({
  gameType: 'phonics',
  questions: PHONICS_QUESTIONS,
  getAnswer: (q) => q.letter,
});
