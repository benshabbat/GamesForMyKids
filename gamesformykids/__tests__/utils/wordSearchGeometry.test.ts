import { describe, it, expect } from 'vitest';
import { buildFoundColorMap, cellFromPoint, getLineCells } from '@/app/games/word-search/wordSearchGeometry';
import type { PlacedWord } from '@/app/games/word-search/wordSearchStore';

describe('getLineCells', () => {
  it('returns every cell on a horizontal, vertical or diagonal run', () => {
    expect(getLineCells([2, 1], [2, 4])).toEqual([[2, 1], [2, 2], [2, 3], [2, 4]]);
    expect(getLineCells([3, 0], [1, 0])).toEqual([[3, 0], [2, 0], [1, 0]]);
    expect(getLineCells([0, 0], [2, 2])).toEqual([[0, 0], [1, 1], [2, 2]]);
  });

  it('collapses an off-angle drag or a single tap to the start cell', () => {
    expect(getLineCells([0, 0], [1, 3])).toEqual([[0, 0]]);
    expect(getLineCells([4, 4], [4, 4])).toEqual([[4, 4]]);
  });
});

describe('cellFromPoint', () => {
  const rect = { left: 100, top: 50, width: 90, height: 90 } as DOMRect;

  it('maps a pointer to its grid cell', () => {
    expect(cellFromPoint(rect, 105, 55, 9)).toEqual([0, 0]);
    expect(cellFromPoint(rect, 189, 139, 9)).toEqual([8, 8]);
    expect(cellFromPoint(rect, 145, 75, 9)).toEqual([2, 4]);
  });

  it('returns null outside the grid', () => {
    expect(cellFromPoint(rect, 99, 60, 9)).toBeNull();
    expect(cellFromPoint(rect, 150, 141, 9)).toBeNull();
  });
});

describe('buildFoundColorMap', () => {
  it('colours only found words, one colour per word', () => {
    const placed = [
      { word: 'אב', cells: [[0, 0], [0, 1]] },
      { word: 'גד', cells: [[1, 0], [1, 1]] },
      { word: 'הו', cells: [[2, 0], [2, 1]] },
    ] as PlacedWord[];
    const map = buildFoundColorMap(placed, new Set(['אב', 'הו']));
    expect(Object.keys(map).sort()).toEqual(['0,0', '0,1', '2,0', '2,1']);
    expect(map['0,0']).toBe(map['0,1']);
    expect(map['0,0']).not.toBe(map['2,0']);
  });
});
