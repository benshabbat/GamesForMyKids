import { beforeEach, describe, expect, it } from 'vitest';
import { buildGrid, GRID_SIZE, useWordSearchStore } from '@/app/games/word-search/wordSearchStore';
import { getLineCells } from '@/app/games/word-search/wordSearchGeometry';
import { WORD_SETS, WORD_PRONUNCIATIONS } from '@/app/games/word-search/data/wordSets';

describe('word-search grid', () => {
  it.each(WORD_SETS.map((s) => [s.name, s] as const))('"%s" places every word intact, many times over', (_n, set) => {
    for (let run = 0; run < 40; run++) {
      const { grid, placed } = buildGrid(set.words);
      expect(placed.map((p) => p.word).sort()).toEqual([...set.words].sort());
      for (const pw of placed) {
        for (const [r, c] of pw.cells) {
          expect(r).toBeGreaterThanOrEqual(0);
          expect(r).toBeLessThan(GRID_SIZE);
          expect(c).toBeGreaterThanOrEqual(0);
          expect(c).toBeLessThan(GRID_SIZE);
        }
        expect(pw.cells.map(([r, c]) => grid[r]![c]).join(''), pw.word).toBe(pw.word);
        expect(getLineCells(pw.cells[0]!, pw.cells[pw.cells.length - 1]!)).toEqual(pw.cells);
      }
      expect(grid.flat().every((ch) => ch.length === 1)).toBe(true);
    }
  });

  it('has a pronunciation for every word and none for words that are not in a set', () => {
    const words = new Set<string>(WORD_SETS.flatMap((s) => s.words));
    expect([...words].filter((w) => !(w in WORD_PRONUNCIATIONS))).toEqual([]);
    expect(Object.keys(WORD_PRONUNCIATIONS).filter((w) => !words.has(w))).toEqual([]);
  });
});

describe('word-search selection', () => {
  beforeEach(() => {
    useWordSearchStore.getState().resetGame();
  });

  it('accepts a short word found inside a longer one (אח inside אחות), in either direction', () => {
    const grid = Array.from({ length: GRID_SIZE }, () => Array<string>(GRID_SIZE).fill('ק'));
    ['א', 'ח', 'ו', 'ת'].forEach((ch, i) => { grid[0]![i] = ch; });
    ['א', 'ח'].forEach((ch, i) => { grid[5]![i] = ch; });
    useWordSearchStore.setState({
      phase: 'playing',
      grid,
      placed: [
        { word: 'אחות', cells: [[0, 0], [0, 1], [0, 2], [0, 3]] },
        { word: 'אח', cells: [[5, 0], [5, 1]] },
      ],
      found: new Set(),
      score: 0,
    });

    expect(useWordSearchStore.getState().submitSelection([[0, 1], [0, 0]])).toBe(true);
    const s = useWordSearchStore.getState();
    expect(s.found.has('אח')).toBe(true);
    expect(s.placed.find((p) => p.word === 'אח')!.cells).toEqual([[0, 1], [0, 0]]);
    expect(s.phase).toBe('playing');

    expect(useWordSearchStore.getState().submitSelection([[0, 0], [0, 1], [0, 2], [0, 3]])).toBe(true);
    expect(useWordSearchStore.getState().phase).toBe('result');
    expect(useWordSearchStore.getState().score).toBe(100);
  });

  it('rejects letters that spell no remaining word', () => {
    useWordSearchStore.getState().startGame(0);
    const { grid } = useWordSearchStore.getState();
    grid[0]![0] = 'ק';
    grid[0]![1] = 'ק';
    expect(useWordSearchStore.getState().submitSelection([[0, 0], [0, 1]])).toBe(false);
  });
});
