'use client';
import { createElement, type ComponentType } from 'react';
import dynamic from 'next/dynamic';
import QuizGameSkeleton from '@/components/ui/QuizGameSkeleton';
import { GENERIC_QUIZ_GAMES } from './registry/genericQuizGames';
import { COMPLEX_QUIZ_GAMES } from './registry/complexQuizGames';
import { CUSTOM_QUIZ_GAME_IDS } from './registry/customQuizGameIds';

// The custom quiz registry statically imports every custom quiz's hook and data,
// so it is loaded only when one of those games is opened.
const CustomQuizGame = dynamic(
  () => import('./registry/customQuizGames').then(({ CUSTOM_QUIZ_GAMES }) => {
    function CustomQuiz({ gameType }: { gameType: string }) {
      const Game = CUSTOM_QUIZ_GAMES[gameType];
      return Game ? createElement(Game) : null;
    }
    return CustomQuiz;
  }),
  { loading: () => <QuizGameSkeleton /> },
);

const customEntry = (gameType: string): ComponentType => {
  const Entry = () => <CustomQuizGame gameType={gameType} />;
  Entry.displayName = `CustomQuiz(${gameType})`;
  return Entry;
};

const QUIZ_COMPONENTS: Record<string, ComponentType> = {
  ...GENERIC_QUIZ_GAMES,
  ...Object.fromEntries(CUSTOM_QUIZ_GAME_IDS.map((id) => [id, customEntry(id)])),
  ...COMPLEX_QUIZ_GAMES,
};

export function getQuizGameComponent(gameType: string): ComponentType | null {
  return QUIZ_COMPONENTS[gameType] ?? null;
}
