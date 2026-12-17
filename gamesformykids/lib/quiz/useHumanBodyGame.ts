'use client';
import { useState, useCallback, useMemo } from 'react';
import { BODY_QUESTIONS, type BodyCategory, type BodyQuestion } from '@/lib/quiz/data/body';
import { QUESTIONS_PER_GAME } from '@/lib/quiz/constants';
import { useQuizSession } from '@/lib/quiz/useQuizSession';
import { shuffle } from '@/lib/utils';

/**
 * The question asks for an organ's job, so every choice must be a job sentence.
 * wrongOptions names organs; their jobs become the wrong answers (topped up with
 * other organs' jobs when a named organ has no question of its own).
 */
export function buildBodyChoices(current: BodyQuestion, all: readonly BodyQuestion[], count = 4): string[] {
  const others = all.filter((q) => q.id !== current.id && q.function !== current.function);
  const named = current.wrongOptions
    .map((part) => others.find((q) => q.part === part)?.function)
    .filter((fn): fn is string => !!fn);
  const fill = shuffle(others.map((q) => q.function).filter((fn) => !named.includes(fn)));
  const wrong = [...new Set([...named, ...fill])].slice(0, count - 1);
  return shuffle([current.function, ...wrong]);
}

export function useHumanBodyGame() {
  const { phase, current, begin, answer, reset } = useQuizSession<BodyQuestion>('human-body');
  const [category, setCategory] = useState<BodyCategory>('הכל');

  const choices = useMemo<string[]>(
    () => (current ? buildBodyChoices(current, BODY_QUESTIONS) : []),
    [current],
  );

  const buildPool = useCallback((cat: BodyCategory) =>
    shuffle(cat === 'הכל' ? BODY_QUESTIONS : BODY_QUESTIONS.filter(q => q.category === cat)).slice(0, QUESTIONS_PER_GAME),
    [],
  );

  const startGame = useCallback((cat: BodyCategory = 'הכל') => {
    setCategory(cat);
    begin(buildPool(cat));
  }, [begin, buildPool]);

  const restart = useCallback(() => {
    reset(buildPool(category));
  }, [reset, buildPool, category]);

  const selectAnswer = useCallback((ans: string) => {
    answer(ans, ans === current?.function);
  }, [answer, current]);

  return { phase, category, currentQuestion: current, choices, startGame, selectAnswer, restart };
}
