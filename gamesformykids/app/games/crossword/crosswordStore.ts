'use client';

import { create } from 'zustand';
import { CROSSWORD_PUZZLES } from './data/puzzles';
import type { CrosswordState, CrosswordActions } from './crosswordTypes';
import { buildGrid, evaluateGrid, getCell } from './crosswordLogic';

export const useCrosswordStore = create<CrosswordState & CrosswordActions>((set, get) => ({
  phase: 'menu',
  puzzle: null,
  puzzleIndex: 0,
  grid: [],
  selectedClue: null,
  selectedCell: null,
  score: 0,
  completedClues: new Set(),

  startGame: (puzzleIndex = 0) => {
    const puzzle = CROSSWORD_PUZZLES[puzzleIndex] ?? CROSSWORD_PUZZLES[0];
    if (!puzzle) return;
    const firstClue = puzzle.clues[0] ?? null;
    set({
      phase: 'playing',
      puzzle,
      puzzleIndex,
      grid: buildGrid(puzzle),
      selectedClue: firstClue,
      selectedCell: firstClue ? { row: firstClue.row, col: firstClue.col } : null,
      score: 0,
      completedClues: new Set(),
    });
  },

  selectClue: (clue) => {
    set({
      selectedClue: clue,
      selectedCell: { row: clue.row, col: clue.col },
    });
  },

  selectCell: (row, col) => {
    const { puzzle, selectedClue } = get();
    if (!puzzle) return;

    const matchingClue =
      puzzle.clues.find(
        (c) =>
          c.direction === selectedClue?.direction &&
          ((c.direction === 'across' && c.row === row && col >= c.col && col < c.col + c.answer.length) ||
            (c.direction === 'down' && c.col === col && row >= c.row && row < c.row + c.answer.length))
      ) ??
      puzzle.clues.find(
        (c) =>
          (c.direction === 'across' && c.row === row && col >= c.col && col < c.col + c.answer.length) ||
          (c.direction === 'down' && c.col === col && row >= c.row && row < c.row + c.answer.length)
      ) ??
      null;

    if (matchingClue) {
      set({ selectedClue: matchingClue, selectedCell: { row, col } });
    }
  },

  typeLetter: (letter) => {
    const { phase, selectedClue, selectedCell, grid, puzzle } = get();
    if (phase !== 'playing' || !selectedClue || !selectedCell || !puzzle) return;

    const newGrid = grid.map((r) => r.map((c) => ({ ...c })));
    const { row, col } = selectedCell;

    const pos =
      selectedClue.direction === 'across'
        ? col - selectedClue.col
        : row - selectedClue.row;

    if (pos < 0 || pos >= selectedClue.answer.length) return;

    const targetCell = getCell(newGrid, row, col);
    if (!targetCell) return;
    targetCell.letter = letter;

    // Move to the next cell of the word, even one a crossing answer already filled: a child
    // types the whole word letter by letter, and skipping a filled cell would shift the rest of
    // their letters one cell along. The last cell keeps the cursor.
    const isLast = pos === selectedClue.answer.length - 1;
    const nextRow = !isLast && selectedClue.direction === 'down' ? row + 1 : row;
    const nextCol = !isLast && selectedClue.direction === 'across' ? col + 1 : col;

    const { grid: checked, completed } = evaluateGrid(puzzle, newGrid);
    const allDone = puzzle.clues.every((c) => completed.has(c.number));

    set({
      grid: checked,
      selectedCell: { row: nextRow, col: nextCol },
      completedClues: completed,
      score: completed.size,
      phase: allDone ? 'result' : 'playing',
    });
  },

  deleteLastLetter: () => {
    const { selectedClue, selectedCell, grid, puzzle } = get();
    if (!selectedClue || !selectedCell || !puzzle) return;

    const newGrid = grid.map((r) => r.map((c) => ({ ...c })));
    const { row, col } = selectedCell;
    const cell = getCell(newGrid, row, col);
    let cursor = selectedCell;

    if (cell?.letter) {
      cell.letter = '';
    } else {
      const pos =
        selectedClue.direction === 'across'
          ? col - selectedClue.col
          : row - selectedClue.row;
      if (pos <= 0) return;
      const prevRow = selectedClue.direction === 'down' ? selectedClue.row + pos - 1 : row;
      const prevCol = selectedClue.direction === 'across' ? selectedClue.col + pos - 1 : col;
      const prevCell = getCell(newGrid, prevRow, prevCol);
      if (prevCell) prevCell.letter = '';
      cursor = { row: prevRow, col: prevCol };
    }

    // Erasing a letter of a finished word un-finishes it (and any word crossing there).
    const { grid: checked, completed } = evaluateGrid(puzzle, newGrid);
    set({ grid: checked, selectedCell: cursor, completedClues: completed, score: completed.size });
  },

  checkWord: () => {
    const { grid, puzzle } = get();
    if (!puzzle) return;
    const { grid: checked, completed } = evaluateGrid(puzzle, grid);
    set({
      grid: checked,
      completedClues: completed,
      score: completed.size,
      phase: puzzle.clues.every((c) => completed.has(c.number)) ? 'result' : 'playing',
    });
  },

  nextPuzzle: () => {
    const { puzzleIndex } = get();
    const next = (puzzleIndex + 1) % CROSSWORD_PUZZLES.length;
    get().startGame(next);
  },

  restart: () =>
    set({
      phase: 'menu',
      puzzle: null,
      grid: [],
      selectedClue: null,
      selectedCell: null,
      score: 0,
      completedClues: new Set(),
    }),
}));
