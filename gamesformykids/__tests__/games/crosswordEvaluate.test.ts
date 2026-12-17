import { beforeEach, describe, expect, it } from 'vitest';
import { CROSSWORD_PUZZLES } from '@/app/games/crossword/data/puzzles';
import { buildGrid, clueCells, evaluateGrid } from '@/app/games/crossword/crosswordLogic';
import { useCrosswordStore } from '@/app/games/crossword/crosswordStore';

const store = useCrosswordStore;
const puzzle = CROSSWORD_PUZZLES[0]!; // חיות
const clue = (n: number) => puzzle.clues.find((c) => c.number === n)!;

function typeWord(n: number) {
  store.getState().selectClue(clue(n));
  for (const ch of clue(n).answer) store.getState().typeLetter(ch);
}

beforeEach(() => {
  store.getState().restart();
  store.getState().startGame(0);
});

describe('crossword evaluateGrid', () => {
  it('completes every clue once all answers are on the grid', () => {
    for (const p of CROSSWORD_PUZZLES) {
      const grid = buildGrid(p);
      for (const c of p.clues) clueCells(c).forEach(([r, col], i) => { grid[r]![col]!.letter = c.answer[i]!; });
      expect(evaluateGrid(p, grid).completed.size, p.title).toBe(p.clues.length);
    }
  });

  it('marks the wrong letters of a filled-in wrong word red, but keeps a finished crossing green', () => {
    const grid = buildGrid(puzzle);
    clueCells(clue(1)).forEach(([r, c], i) => { grid[r]![c]!.letter = clue(1).answer[i]!; }); // כבש
    clueCells(clue(2)).forEach(([r, c], i) => { if (i > 0) grid[r]![c]!.letter = 'ק'; }); // ב + קקקק
    const { grid: checked, completed } = evaluateGrid(puzzle, grid);
    expect(completed.has(1)).toBe(true);
    expect(completed.has(2)).toBe(false);
    expect(checked[0]![2]!.correct).toBe(true); // shared ב
    expect(checked[1]![2]!.correct).toBe(false);
  });
});

describe('crossword store', () => {
  it('finishes a crossing word that gets its last letter from another answer', () => {
    // Fill ברווז (2, down) except its first letter, which כבש (1, across) supplies.
    const { grid } = store.getState();
    clueCells(clue(2)).forEach(([r, c], i) => { if (i > 0) grid[r]![c]!.letter = clue(2).answer[i]!; });
    store.setState({ grid: grid.map((row) => row.map((cell) => ({ ...cell }))) });

    typeWord(1);

    const { completedClues, score } = store.getState();
    expect(completedClues.has(1)).toBe(true);
    expect(completedClues.has(2)).toBe(true);
    expect(score).toBe(2);
  });

  it('un-finishes a word when one of its letters is erased', () => {
    typeWord(5); // צב
    expect(store.getState().completedClues.has(5)).toBe(true);

    store.getState().deleteLastLetter();

    expect(store.getState().completedClues.has(5)).toBe(false);
    expect(store.getState().score).toBe(0);
  });

  it('reaches the result once every word is in', () => {
    for (const c of puzzle.clues) typeWord(c.number);
    expect(store.getState().phase).toBe('result');
    expect(store.getState().score).toBe(puzzle.clues.length);
  });
});
