import { describe, it, expect } from 'vitest';
import { GAME_ITEMS_MAP } from '@/lib/constants/gameItemsMap';
import { PHOTO_CARD_GAME_TYPES } from '@/lib/constants/ui/photoCardGameTypes';
import { cardVisualKey } from '@/lib/utils/game/gameUtils';
import type { GameType } from '@/lib/types/core/base';

describe('GAME_ITEMS_MAP — data integrity', () => {
  it('every game type maps to a non-empty array', () => {
    for (const [key, items] of Object.entries(GAME_ITEMS_MAP)) {
      expect(items, `"${key}" should be defined`).toBeDefined();
      expect(Array.isArray(items), `"${key}" should be an array`).toBe(true);
      expect(items.length, `"${key}" should not be empty`).toBeGreaterThan(0);
    }
  });

  it('every item has required fields: name and hebrew', () => {
    for (const [key, items] of Object.entries(GAME_ITEMS_MAP)) {
      for (const item of items) {
        expect(item.name, `item in "${key}" missing name`).toBeTruthy();
        expect(item.hebrew, `item in "${key}" missing hebrew`).toBeTruthy();
      }
    }
  });

  it('every item name is unique within its game type', () => {
    for (const [key, items] of Object.entries(GAME_ITEMS_MAP)) {
      const names = items.map(i => i.name);
      const duplicates = names.filter((n, i) => names.indexOf(n) !== i);
      expect(duplicates, `"${key}" has duplicate item names: ${duplicates}`).toHaveLength(0);
    }
  });

  // Emoji cards hide the Hebrew label, so the emoji (+ digit) is the only cue a child
  // who can't read yet has. Two answers drawn the same way can't be told apart.
  // Photo decks show real pictures instead. In "family" relatives share faces
  // (אבא / דוד); generateVisuallyDistinctOptions keeps look-alikes out of one round.
  const SHARED_FACES_ALLOWED: ReadonlySet<string> = new Set(['family']);
  const emojiDecks = Object.keys(GAME_ITEMS_MAP).filter(
    (key) => !PHOTO_CARD_GAME_TYPES.has(key as GameType) && !SHARED_FACES_ALLOWED.has(key),
  );

  it.each(emojiDecks)('"%s" never draws two different answers the same way', (key) => {
    const items = GAME_ITEMS_MAP[key as GameType] ?? [];
    const byVisual = new Map<string, string[]>();
    for (const item of items) {
      const visual = cardVisualKey(item);
      byVisual.set(visual, [...(byVisual.get(visual) ?? []), item.hebrew]);
    }
    const shared = [...byVisual]
      .filter(([, names]) => names.length > 1)
      .map(([visual, names]) => `${visual}: ${names.join(', ')}`);
    expect(shared).toEqual([]);
  });
});
