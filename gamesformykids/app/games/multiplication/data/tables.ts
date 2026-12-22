import { getRandomItem, shuffle } from '@/lib/utils';

export interface MultiplicationQuestion {
  a: number;
  b: number;
  answer: number;
  choices: number[];
}

export const MIXED_LEVEL = 0;

export function generateQuestion(level: number): MultiplicationQuestion {
  const a = level === MIXED_LEVEL ? Math.floor(Math.random() * 10) + 1 : level;
  const b = Math.floor(Math.random() * 10) + 1;
  const answer = a * b;

  const choices = shuffle([answer, ...pickWrongAnswers(a, b, answer)]);
  return { a, b, answer, choices };
}

/**
 * Three wrong answers for a × b. Two are neighbouring products of the same table
 * (a × (b ± 1), a × (b + 2)…) — the classic slip — and one is a number right next to one of
 * the table products on screen (picked at random, so it does not point at the answer). With only
 * "answer ± a few" as distractors the right answer was nearly always the one choice in the table
 * (in the ×10 table, the only number ending in 0), so it could be picked without knowing it.
 */
export function pickWrongAnswers(a: number, b: number, answer: number): number[] {
  const wrongs = new Set<number>();
  // b + 1 and b + 2 always qualify, so there are always at least two of these.
  const sameTable = shuffle([b - 2, b - 1, b + 1, b + 2].map((k) => a * k).filter((v) => v > 0));
  for (const v of sameTable.slice(0, 2)) wrongs.add(v);
  const anchor = getRandomItem([answer, ...wrongs])!;
  const near = shuffle([anchor - 2, anchor - 1, anchor + 1, anchor + 2, anchor + 3]);
  for (const v of near) {
    if (wrongs.size >= 3) break;
    if (v > 0 && v !== answer) wrongs.add(v);
  }
  // Only reachable for tiny tables (×1) where the candidates overlap.
  for (let v = answer + 1; wrongs.size < 3; v++) wrongs.add(v);
  return Array.from(wrongs);
}

export const LEVELS = [MIXED_LEVEL, ...Array.from({ length: 10 }, (_, i) => i + 1)];
const TIME_PER_QUESTION = 10; // seconds
export const QUESTIONS_PER_LEVEL = 8;

// Harder tables (and the mixed mode, which draws from all of them) get a few extra seconds.
const HARD_LEVELS = new Set([6, 7, 8, 9, MIXED_LEVEL]);
export function getTimeForLevel(level: number): number {
  return HARD_LEVELS.has(level) ? TIME_PER_QUESTION + 4 : TIME_PER_QUESTION;
}
