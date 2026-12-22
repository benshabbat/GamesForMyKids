/**
 * Pure helpers for useBaseGame — no React, no Zustand.
 */
import { BaseGameItem } from "@/lib/types/core/base";
import type { DifficultyLevel } from "@/lib/types/games/base";
import { GAME_CONSTANTS } from "@/lib/constants";
import {
  getRandomItem,
  generateOptions,
  generateVisuallyDistinctOptions,
} from "@/lib/utils/game/gameUtils";

/**
 * What the start screen's difficulty picker changes in a card game: how many items are in
 * play from the first round (more are added as the level rises) and how many answer cards a
 * round shows. Easy keeps 3 cards for the whole game; before, the pool outgrew 3 after three
 * right answers and easy played exactly like medium.
 */
const CARD_DIFFICULTY: Record<DifficultyLevel, { BASE_COUNT: number; OPTIONS_COUNT: number }> = {
  easy: { BASE_COUNT: 3, OPTIONS_COUNT: 3 },
  medium: { BASE_COUNT: 4, OPTIONS_COUNT: GAME_CONSTANTS.OPTIONS_COUNT },
  hard: { BASE_COUNT: 6, OPTIONS_COUNT: GAME_CONSTANTS.OPTIONS_COUNT },
};

export function cardDifficultyConstants(difficulty: DifficultyLevel) {
  return { ...(CARD_DIFFICULTY[difficulty] ?? CARD_DIFFICULTY.medium), INCREMENT: 1, LEVEL_THRESHOLD: 3 };
}

/** Milestone bonuses: 5→+5pts, 10→+10pts, 20→+20pts */
const STREAK_BONUS: Record<number, number> = { 5: 5, 10: 10, 20: 20 };

export function getStreakBonus(streak: number): number | undefined {
  return STREAK_BONUS[streak];
}

export function getSessionDurationSeconds(sessionStart: number): number {
  return Math.round((Date.now() - sessionStart) / 1000);
}

/** Items from the pool whose names were missed in the finished session. */
export function collectMistakeItems<T extends BaseGameItem>(
  items: readonly T[],
  mistakeNames: readonly string[],
): T[] {
  return items.filter((item) => mistakeNames.includes(item.name));
}

/** First challenge + options for a mistake-review session (drawn from the mistakes pool only). */
export function buildMistakeReviewRound<T extends BaseGameItem>(
  mistakes: readonly T[],
  distinctVisuals: boolean,
  optionsCount: number = GAME_CONSTANTS.OPTIONS_COUNT,
): { challenge: T; options: T[] } {
  const challenge = getRandomItem(mistakes as T[]) as T;
  const pool = mistakes as T[];
  const options = (distinctVisuals
    ? generateVisuallyDistinctOptions(challenge, pool, optionsCount, 'name')
    : generateOptions(challenge, pool, optionsCount, 'name')) as T[];
  return { challenge, options };
}
