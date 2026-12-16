'use client';
import { CITY_BUILDER_QUESTIONS } from '@/lib/quiz/data/city-builder';
import { createAnswerOptionsQuizHook } from '@/lib/quiz/createAnswerOptionsQuizHook';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';

const useCityBuilderQuiz = createAnswerOptionsQuizHook({
  gameType: 'city-builder',
  questions: CITY_BUILDER_QUESTIONS,
  getAnswer: (q) => q.answer,
});

/** The standard answer-options quiz, plus the session numbers the city scene is drawn from. */
export function useCityBuilderGame() {
  const quiz = useCityBuilderQuiz();

  const buildingsBuilt = useQuizGameStore(s => s.score);
  const isCorrect      = useQuizGameStore(s => s.isCorrect);
  const questionIndex  = useQuizGameStore(s => s.index);
  const total          = useQuizGameStore(s => s.total);

  return { ...quiz, buildingsBuilt, isCorrect, questionIndex, total };
}
