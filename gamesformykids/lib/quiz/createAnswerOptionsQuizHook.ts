'use client';

import { useCallback, useMemo } from 'react';
import { QUESTIONS_PER_GAME } from '@/lib/quiz/constants';
import { useQuizSession } from '@/lib/quiz/useQuizSession';
import { shuffle } from '@/lib/utils';

interface Config<Q extends { wrongOptions: readonly string[] }> {
  gameType: string;
  questions: Q[];
  /** The correct answer's text, exactly as it appears on its button. */
  getAnswer: (q: Q) => string;
  questionsPerGame?: number;
}

/**
 * Hook factory for the common quiz shape: each question has one right answer
 * plus `wrongOptions`, all shown as shuffled text buttons, and a game is a
 * random draw of `questionsPerGame` questions.
 *
 * Bind the result to a `use*` name — React Compiler only treats `use*` calls
 * as hooks:
 *   export const useNikudGame = createAnswerOptionsQuizHook({ ... });
 */
export function createAnswerOptionsQuizHook<Q extends { wrongOptions: readonly string[] }>(config: Config<Q>) {
  const { gameType, questions, getAnswer, questionsPerGame = QUESTIONS_PER_GAME } = config;
  const drawQuestions = () => shuffle(questions).slice(0, questionsPerGame);

  return function useAnswerOptionsQuiz() {
    const { phase, current, begin, answer, reset } = useQuizSession<Q>(gameType);

    const choices = useMemo(
      () => (current ? shuffle([getAnswer(current), ...current.wrongOptions]) : []),
      [current],
    );

    const startGame = useCallback(() => begin(drawQuestions()), [begin]);

    const selectAnswer = useCallback((choice: string) => {
      if (!current) return;
      answer(choice, choice === getAnswer(current));
    }, [answer, current]);

    const restart = useCallback(() => reset(drawQuestions()), [reset]);

    return { phase, current, choices, startGame, selectAnswer, restart };
  };
}
