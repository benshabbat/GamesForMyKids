'use client';
import type { ComponentProps, ComponentType, ReactNode } from 'react';
import { makeQuizGame } from '../../makeQuizGame';
import { QuizMenuScreen, QuizResultScreen } from '@/components/game/quiz';

type MenuProps = Omit<ComponentProps<typeof QuizMenuScreen>, 'onStart'>;
type ResultProps = Omit<ComponentProps<typeof QuizResultScreen>, 'onRestart'>;

interface StandardQuizSpec<S, C> {
  /** QuizMenuScreen props; `onStart` is wired to the hook's `startGame`. */
  menu: MenuProps;
  /** QuizResultScreen props; `onRestart` is wired to the hook's `restart`. */
  result: ResultProps | ((state: S) => ResultProps);
  /** The question being asked; the question screen is only rendered while this is truthy. */
  current: (state: S) => C;
  question: (current: NonNullable<C>, state: S) => ReactNode;
}

/**
 * makeQuizGame for the common shape: a QuizMenuScreen, a question screen shown while there is a
 * current question, and a QuizResultScreen. Each game states only what differs.
 */
export function makeStandardQuizGame<S extends { startGame: () => void; restart: () => void }, C>(
  useGame: () => S,
  spec: StandardQuizSpec<S, C>,
): ComponentType {
  return makeQuizGame(useGame, (state) => {
    const current = spec.current(state);
    const result = typeof spec.result === 'function' ? spec.result(state) : spec.result;
    return {
      menu: <QuizMenuScreen {...spec.menu} onStart={state.startGame} />,
      question: current ? spec.question(current, state) : null,
      result: <QuizResultScreen {...result} onRestart={state.restart} />,
    };
  });
}
