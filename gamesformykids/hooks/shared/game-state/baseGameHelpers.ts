/**
 * Pure helpers for useBaseGame — no React, no Zustand.
 */
import { BaseGameItem } from "@/lib/types/core/base";
import { GAME_CONSTANTS } from "@/lib/constants";
import {
  getRandomItem,
  generateOptions,
  generateVisuallyDistinctOptions,
} from "@/lib/utils/game/gameUtils";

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
): { challenge: T; options: T[] } {
  const challenge = getRandomItem(mistakes as T[]) as T;
  const pool = mistakes as T[];
  const options = (distinctVisuals
    ? generateVisuallyDistinctOptions(challenge, pool, GAME_CONSTANTS.OPTIONS_COUNT, 'name')
    : generateOptions(challenge, pool, GAME_CONSTANTS.OPTIONS_COUNT, 'name')) as T[];
  return { challenge, options };
}
