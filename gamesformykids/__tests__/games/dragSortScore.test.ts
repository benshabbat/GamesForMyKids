import { describe, it, expect, beforeEach } from 'vitest';
import { useDragSortStore } from '@/app/games/drag-sort/dragSortStore';
import { DRAG_LEVELS } from '@/app/games/drag-sort/dragSortData';

const level = DRAG_LEVELS[0]!;
const wrongBin = (categoryId: string) => level.categories.find((c) => c.id !== categoryId)!.id;

describe('drag-sort score', () => {
  beforeEach(() => useDragSortStore.getState().startLevel(0));

  it('scores every item when all are sorted on the first try', () => {
    for (const item of level.items) useDragSortStore.getState().placeItem(item.id, item.categoryId);
    const s = useDragSortStore.getState();
    expect(s.phase).toBe('result');
    expect(s.score).toBe(level.items.length);
    expect(s.errors).toBe(0);
  });

  it('does not score an item that was first dropped in the wrong bin', () => {
    const [first, ...rest] = level.items;
    useDragSortStore.getState().placeItem(first!.id, wrongBin(first!.categoryId));
    useDragSortStore.getState().placeItem(first!.id, first!.categoryId);
    for (const item of rest) useDragSortStore.getState().placeItem(item.id, item.categoryId);
    const s = useDragSortStore.getState();
    expect(s.phase).toBe('result');
    expect(s.score).toBe(level.items.length - 1);
    expect(s.errors).toBe(1);
  });

  it('ignores a second drop of an item already placed', () => {
    const item = level.items[0]!;
    useDragSortStore.getState().placeItem(item.id, item.categoryId);
    expect(useDragSortStore.getState().placeItem(item.id, item.categoryId)).toBe(false);
    expect(useDragSortStore.getState().score).toBe(1);
  });
});
