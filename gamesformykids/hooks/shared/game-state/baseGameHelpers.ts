/**
 * Pure helpers for useBaseGame — no React, no Zustand.
 */
import type { BaseGameItem, GameType } from "@/lib/types/core/base";
import type { DifficultyLevel } from "@/lib/types/games/base";
import { GAME_CONSTANTS } from "@/lib/constants";
import {
  cardVisualKey,
  getRandomItem,
  generateOptions,
  generateUniqueGroupOptions,
  generateVisuallyDistinctOptions,
  shuffle,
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

/** How a game chooses the wrong cards of a round. */
export interface RoundRules {
  optionsCount?: number;
  /** One card per value of this field (letters that sound alike, countries of one continent). */
  uniqueByField?: string | undefined;
  /** No two cards that look the same (the cards show only an emoji). */
  distinctVisuals?: boolean;
}

/** The answer cards of a round: the challenge and wrong ones from the pool. */
export function optionsFor<T extends BaseGameItem>(
  challenge: T,
  pool: readonly T[],
  { optionsCount = GAME_CONSTANTS.OPTIONS_COUNT, uniqueByField, distinctVisuals = false }: RoundRules,
): T[] {
  const items = pool as T[];
  if (uniqueByField) return generateUniqueGroupOptions(challenge, items, optionsCount, uniqueByField as keyof T);
  if (distinctVisuals) return generateVisuallyDistinctOptions(challenge, items, optionsCount, 'name');
  return generateOptions(challenge, items, optionsCount, 'name') as T[];
}

/**
 * Decks learned in their own order: the game opens with the first ones and adds the next.
 * Every other deck is shuffled for each game.
 */
const ORDERED_DECKS: ReadonlySet<GameType> = new Set<GameType>([
  'letters', 'phonics', 'numbers', 'number-words', 'ordinals', 'days-of-week', 'months-of-year',
]);

/**
 * The order in which a new game brings its items into play. A game starts with only the first
 * few and adds one every three right answers, so with a fixed order every game of "animals"
 * opened on the same dog, cat, cow and horse, and most of the deck was hardly ever seen.
 *
 * Items that can't share a round (same picture, same continent) go to the end, so the opening
 * round always has enough different cards.
 */
export function dealDeck<T extends BaseGameItem>(
  gameType: GameType,
  items: readonly T[],
  { uniqueByField, distinctVisuals = false }: RoundRules,
): T[] {
  if (ORDERED_DECKS.has(gameType)) return [...items];
  const keyOf = (item: T): unknown =>
    uniqueByField ? item[uniqueByField as keyof T] : distinctVisuals ? cardVisualKey(item) : item.name;
  const seen = new Set<unknown>();
  const first: T[] = [];
  const repeats: T[] = [];
  for (const item of shuffle([...items])) {
    (seen.has(keyOf(item)) ? repeats : first).push(item);
    seen.add(keyOf(item));
  }
  return [...first, ...repeats];
}

/** First challenge + options for a mistake-review session (drawn from the mistakes pool only). */
export function buildMistakeReviewRound<T extends BaseGameItem>(
  mistakes: readonly T[],
  distinctVisuals: boolean,
  optionsCount: number = GAME_CONSTANTS.OPTIONS_COUNT,
): { challenge: T; options: T[] } {
  const challenge = getRandomItem(mistakes as T[]) as T;
  return { challenge, options: optionsFor(challenge, mistakes, { optionsCount, distinctVisuals }) };
}
