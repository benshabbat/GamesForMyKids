import type { CrosswordPuzzle } from './data/puzzles';
import type { CellState } from './crosswordTypes';

export function buildGrid(puzzle: CrosswordPuzzle): CellState[][] {
  const size = puzzle.gridSize;
  const grid: CellState[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({
      letter: '',
      correct: null,
      blocked: true,
      clueNumbers: [],
    }))
  );

  for (const clue of puzzle.clues) {
    for (let i = 0; i < clue.answer.length; i++) {
      const row = clue.direction === 'down' ? clue.row + i : clue.row;
      const col = clue.direction === 'across' ? clue.col + i : clue.col;
      if (row < size && col < size) {
        const cell = grid[row]?.[col];
        if (cell) {
          cell.blocked = false;
          if (i === 0) {
            cell.clueNumbers = [...cell.clueNumbers, clue.number];
          }
        }
      }
    }
  }

  return grid;
}

export function getCell(grid: CellState[][], row: number, col: number): CellState | null {
  return grid[row]?.[col] ?? null;
}

type Clue = CrosswordPuzzle['clues'][number];

/** The [row, col] of each letter of a clue's answer, in reading order. */
export function clueCells(clue: Clue): Array<[number, number]> {
  return [...clue.answer].map((_, i) => [
    clue.direction === 'down' ? clue.row + i : clue.row,
    clue.direction === 'across' ? clue.col + i : clue.col,
  ]);
}

/**
 * Re-checks every clue against the letters on the grid. A clue whose cells spell its answer is
 * completed and its cells turn green; a word that is filled in but wrong shows its wrong letters
 * in red; everything else is uncoloured. Checking all clues (not only the one being typed) means
 * a crossing word that got its last letter from another answer completes too, and changing a
 * letter of a finished word un-finishes it.
 */
export function evaluateGrid(
  puzzle: CrosswordPuzzle,
  grid: CellState[][],
): { grid: CellState[][]; completed: Set<number> } {
  const next = grid.map((r) => r.map((c) => ({ ...c, correct: null as boolean | null })));
  const completed = new Set<number>();
  const wrongCells: Array<[number, number]> = [];

  for (const clue of puzzle.clues) {
    const cells = clueCells(clue);
    const letters = cells.map(([r, c]) => next[r]?.[c]?.letter ?? '');
    if (letters.some((l) => !l)) continue;
    if (letters.join('') === clue.answer) {
      completed.add(clue.number);
      for (const [r, c] of cells) next[r]![c]!.correct = true;
    } else {
      cells.forEach(([r, c], i) => { if (letters[i] !== clue.answer[i]) wrongCells.push([r, c]); });
    }
  }
  // A letter that belongs to a finished word stays green even if a crossing word is still wrong.
  for (const [r, c] of wrongCells) {
    const cell = next[r]![c]!;
    if (cell.correct !== true) cell.correct = false;
  }

  return { grid: next, completed };
}
