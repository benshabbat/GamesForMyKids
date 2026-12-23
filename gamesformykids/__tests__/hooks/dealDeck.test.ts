import { describe, expect, it } from 'vitest';
import { dealDeck, optionsFor } from '@/hooks/shared/game-state/baseGameHelpers';
import type { BaseGameItem } from '@/lib/types/core/base';

const item = (name: string, emoji: string, extra: object = {}) =>
  ({ name, hebrew: name, english: name, emoji, color: 'bg-blue-500', ...extra }) as BaseGameItem;
const names = (items: readonly BaseGameItem[]) => items.map((i) => i.name);

describe('dealDeck', () => {
  const deck = Array.from({ length: 12 }, (_, i) => item(`i${i}`, String.fromCodePoint(0x1f400 + i)));

  it('deals every item once, in a different order each game', () => {
    const orders = new Set(Array.from({ length: 20 }, () => names(dealDeck('animals', deck, {})).join()));
    expect(orders.size).toBeGreaterThan(1);
    expect(names(dealDeck('animals', deck, {})).sort()).toEqual(names(deck).sort());
  });

  it.each(['letters', 'phonics', 'numbers', 'number-words', 'ordinals', 'days-of-week', 'months-of-year'] as const)(
    '%s keeps the order it is learned in', (gameType) => {
      expect(names(dealDeck(gameType, deck, {}))).toEqual(names(deck));
    });

  it('always opens with cards that look different', () => {
    // Five of the eight items share one picture: a plain shuffle often opens with several of them.
    const twins = [...Array.from({ length: 5 }, (_, i) => item(`t${i}`, '🐦')), item('a', '🐶'), item('b', '🐱'), item('c', '🐮')];
    for (let i = 0; i < 30; i++) {
      const pool = dealDeck('exotic-birds', twins, { distinctVisuals: true }).slice(0, 4);
      expect(new Set(pool.map((p) => p.emoji)).size).toBe(4);
      expect(optionsFor(pool[0]!, pool, { distinctVisuals: true })).toHaveLength(4);
    }
  });

  it('opens with one item of each group when a round allows one per group', () => {
    const countries = ['אסיה', 'אירופה', 'אפריקה', 'אמריקה'].flatMap((group) =>
      [0, 1, 2].map((i) => item(`${group}${i}`, '🏳️', { group })));
    for (let i = 0; i < 30; i++) {
      const pool = dealDeck('geography-continents', countries, { uniqueByField: 'group' }).slice(0, 4);
      expect(new Set(pool.map((p) => (p as BaseGameItem & { group: string }).group)).size).toBe(4);
    }
  });
});
