'use client';
import type { ComponentType } from 'react';
import { LANGUAGE_QUIZ_GAMES } from './custom/language';
import { MATH_QUIZ_GAMES } from './custom/math';
import { KNOWLEDGE_QUIZ_GAMES } from './custom/knowledge';
import { ACTIVITY_QUIZ_GAMES } from './custom/activity';

/**
 * Games built with makeQuizGame — custom hooks, menus as MenuScreen configs, lazy-loaded question/result screens.
 * Opening /games/clock does NOT download soccer/phonics/nature screens (and vice versa).
 * The games live in ./custom/ grouped by theme; this is the combined registry.
 */
export const CUSTOM_QUIZ_GAMES: Record<string, ComponentType> = {
  ...KNOWLEDGE_QUIZ_GAMES,
  ...MATH_QUIZ_GAMES,
  ...LANGUAGE_QUIZ_GAMES,
  ...ACTIVITY_QUIZ_GAMES,
};
