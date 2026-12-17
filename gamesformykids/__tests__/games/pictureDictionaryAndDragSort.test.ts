import { describe, expect, it } from 'vitest';
import { buildDictionary, CATEGORY_LABELS } from '@/app/games/picture-dictionary/pictureDictionaryStore';
import { DRAG_LEVELS } from '@/app/games/drag-sort/dragSortData';

describe('picture-dictionary', () => {
  it('shows a Hebrew label (never the English key) for every category it lists', () => {
    const categories = new Set(buildDictionary().map((i) => i.category));
    expect([...categories].filter((c) => !CATEGORY_LABELS[c])).toEqual([]);
  });
});

describe('drag-sort levels', () => {
  it.each(DRAG_LEVELS.map((l) => [l.id, l] as const))('%s: every item sorts into a category of its level', (_id, level) => {
    const ids = new Set(level.categories.map((c) => c.id));
    for (const item of level.items) expect(ids.has(item.categoryId), item.id).toBe(true);
    expect(new Set(level.items.map((i) => i.id)).size).toBe(level.items.length);
    for (const c of level.categories) {
      expect(level.items.some((i) => i.categoryId === c.id), `${c.label} is empty`).toBe(true);
    }
  });
});
