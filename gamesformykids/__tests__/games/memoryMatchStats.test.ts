import { describe, it, expect } from 'vitest';
import { resolveCardMatch } from '@/app/games/memory/stores/memoryMatchLogic';
import type { MemoryStoreState } from '@/app/games/memory/stores/memoryStoreTypes';
import type { MemoryCard, GameStats } from '@/app/games/memory/types/memory';

const animal = (name: string) => ({ name, emoji: '🐶', color: '', sound: '' }) as unknown as MemoryCard['animal'];
const card = (id: number, name: string, timesFlipped: number): MemoryCard => ({
  id, animal: animal(name), isFlipped: true, isMatched: false, timesFlipped,
});
const stats = (over: Partial<GameStats> = {}): GameStats => ({
  moves: 0, score: 0, perfectMatches: 0, streak: 0, bestStreak: 0, ...over,
});
const state = (cards: MemoryCard[], gameStats: GameStats) =>
  ({ cards, matchedPairs: [], gameStats }) as unknown as MemoryStoreState;

describe('memory: match statistics', () => {
  it('counts a perfect match when a card was matched the first time it was seen', () => {
    const out = resolveCardMatch(state([card(0, 'dog', 1), card(1, 'dog', 3)], stats()), 0, 1, 6);
    expect(out.isMatch).toBe(true);
    expect(out.gameStats.perfectMatches).toBe(1);
  });

  it('does not count it as perfect when both cards had been seen before', () => {
    const out = resolveCardMatch(state([card(0, 'dog', 2), card(1, 'dog', 2)], stats()), 0, 1, 6);
    expect(out.gameStats.perfectMatches).toBe(0);
  });

  it('keeps the best streak after a miss resets the current streak', () => {
    const hit = resolveCardMatch(state([card(0, 'dog', 1), card(1, 'dog', 1)], stats({ streak: 2, bestStreak: 2 })), 0, 1, 6);
    expect(hit.gameStats.streak).toBe(3);
    expect(hit.gameStats.bestStreak).toBe(3);

    const miss = resolveCardMatch(state([card(0, 'dog', 1), card(1, 'cat', 1)], hit.gameStats), 0, 1, 6);
    expect(miss.gameStats.streak).toBe(0);
    expect(miss.gameStats.bestStreak).toBe(3);
  });
});
