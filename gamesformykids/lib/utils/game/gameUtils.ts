/**
 * אוסף פונקציות עזר גנריות למשחקים
 */
import { GAME_CONSTANTS } from "../../constants";
import { useGameProgressStore } from '@/lib/stores';
import { shuffle } from './cardUtils';
import { speakPositiveFeedback, speakNegativeFeedback } from './feedbackUtils';

// ── Re-exports from domain files (backward compat) ──────────────────────────
export { playSuccessSound, playMemorySuccessSound } from './audioUtils';
export { shuffle, createShuffledMemoryCards } from './cardUtils';
export { speakStartMessage, speakItemName } from './feedbackUtils';

/**
 * פונקציית עזר להשהייה
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * מפרמט שניות לתצוגת שעון "M:SS" (בלי אפס מוביל בדקות)
 */
export function formatGameTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * מספר שלם אקראי בטווח [min, max] (כולל קצוות)
 */
export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * בוחר פריט אקראי מתוך מערך
 */
export function getRandomItem<T>(items: readonly T[]): T {
  if (!items || items.length === 0) {
    throw new Error("Cannot get random item from empty array");
  }
  return items[Math.floor(Math.random() * items.length)]!;
}

/**
 * פונקציה גנרית ליצירת אפשרויות לבחירה במשחק עם תשובה נכונה אחת
 */
export function generateOptions<T>(
  correctItem: T,
  allItems: T[],
  count: number = 4,
  idField: keyof T = 'name' as keyof T
): T[] {
  const incorrectItems = allItems.filter(item => item[idField] !== correctItem[idField]);
  const selectedIncorrect = shuffle(incorrectItems).slice(0, count - 1);
  return shuffle([correctItem, ...selectedIncorrect]);
}

/**
 * What a child actually sees on an emoji card: the emoji plus the optional digit
 * (coins and months share an emoji and differ only by their digit).
 */
export function cardVisualKey(item: { readonly emoji?: string; readonly digit?: string }): string {
  return `${item.emoji ?? ''}|${item.digit ?? ''}`;
}

/**
 * Like generateOptions, for decks whose cards show only an emoji (the Hebrew label
 * is hidden). A wrong answer that looks exactly like the correct card would make
 * the round unsolvable, so wrong answers must look different from it — and,
 * where the pool allows, from each other.
 */
export function generateVisuallyDistinctOptions<T extends { readonly emoji?: string; readonly digit?: string }>(
  correctItem: T,
  allItems: readonly T[],
  count: number = 4,
  idField: keyof T = 'name' as keyof T
): T[] {
  const seen = new Set<string>([cardVisualKey(correctItem)]);
  const distinct: T[] = [];
  const repeats: T[] = [];
  for (const item of shuffle([...allItems])) {
    if (item[idField] === correctItem[idField]) continue;
    const key = cardVisualKey(item);
    if (key === cardVisualKey(correctItem)) continue;
    if (seen.has(key)) {
      repeats.push(item);
    } else {
      seen.add(key);
      distinct.push(item);
    }
  }
  const wrong = [...distinct, ...repeats].slice(0, count - 1);
  return shuffle([correctItem, ...wrong]);
}

/**
 * Like generateOptions but guarantees one item per unique groupField value among wrong answers.
 * Used by geography-continents to ensure 4 options each from a different continent.
 */
export function generateUniqueGroupOptions<T>(
  correctItem: T,
  allItems: T[],
  count: number = 4,
  groupField: keyof T = 'name' as keyof T
): T[] {
  const correctGroup = correctItem[groupField];
  const seen = new Set<unknown>([correctGroup]);
  const uniqueWrong: T[] = [];
  for (const item of shuffle([...allItems])) {
    const group = item[groupField];
    if (!seen.has(group)) {
      seen.add(group);
      uniqueWrong.push(item);
      if (uniqueWrong.length >= count - 1) break;
    }
  }
  return shuffle([correctItem, ...uniqueWrong]);
}

/**
 * פונקציה גנרית לטיפול בתשובה נכונה
 *
 * `isCurrent` turns false once the round is over (finished, restarted, left): whatever is still
 * waiting for the celebration to end then stops, so it can't raise the level of the next game.
 */
export async function handleCorrectGameAnswer(
  setShowCelebration: (v: boolean) => void,
  onLevelComplete: () => Promise<void>,
  isCurrent: () => boolean = () => true,
): Promise<void> {
  useGameProgressStore.getState().incrementScore(GAME_CONSTANTS.SCORE_INCREMENT);
  setShowCelebration(true);

  await speakPositiveFeedback();

  await delay(GAME_CONSTANTS.DELAYS.NEXT_ITEM_DELAY);
  await delay(GAME_CONSTANTS.DELAYS.CELEBRATION_DURATION);
  if (!isCurrent()) return;

  useGameProgressStore.getState().incrementLevel(Infinity);
  setShowCelebration(false);

  await onLevelComplete();
}

/**
 * פונקציה גנרית לטיפול בתשובה שגויה
 */
export async function handleWrongGameAnswer(
  onSpeakItem: () => Promise<void>
): Promise<void> {
  await speakNegativeFeedback();
  await delay(GAME_CONSTANTS.DELAYS.RETRY_DELAY);
  await onSpeakItem();
}

