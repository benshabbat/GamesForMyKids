'use client';
import { HEBREW_ALPHABET } from '@/lib/constants/hebrewAlphabet';
import { create } from 'zustand';
import { WORD_SETS, type WordSet } from './data/wordSets';
import { getRandomItem } from '@/lib/utils';

export const GRID_SIZE = 9;

type Dir = readonly [number, number];
const DIRECTIONS: Dir[] = [
  [0, 1], [0, -1], [1, 0], [-1, 0],
  [1, 1], [1, -1], [-1, 1], [-1, -1],
] as const;

export type PlacedWord = {
  word: string;
  cells: Array<[number, number]>;
};

type Phase = 'menu' | 'playing' | 'result';

interface State {
  phase: Phase;
  theme: WordSet;
  grid: string[][];
  placed: PlacedWord[];
  found: Set<string>;
  score: number;
}

interface Actions {
  startGame: (themeIdx: number) => void;
  submitSelection: (cells: Array<[number, number]>) => boolean;
  resetGame: () => void;
}

function canPlace(grid: string[][], letters: string[], row: number, col: number, dir: Dir): boolean {
  const [dr, dc] = dir;
  for (let i = 0; i < letters.length; i++) {
    const r = row + i * dr;
    const c = col + i * dc;
    if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) return false;
    const cell = grid[r]?.[c];
    if (cell !== '' && cell !== letters[i]) return false;
  }
  return true;
}

type Placement = { row: number; col: number; dir: Dir };

/** Every position and direction where `letters` fits the grid as it stands. */
function placementsFor(grid: string[][], letters: string[]): Placement[] {
  const out: Placement[] = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      for (const dir of DIRECTIONS) {
        if (canPlace(grid, letters, row, col, dir)) out.push({ row, col, dir });
      }
    }
  }
  return out;
}

/** Writes `word` at a random spot where it fits and returns its cells, or null when it fits nowhere. */
function placeWord(grid: string[][], word: string): PlacedWord | null {
  const letters = [...word];
  const options = placementsFor(grid, letters);
  if (options.length === 0) return null;
  const { row, col, dir } = getRandomItem(options);
  const cells = letters.map((ch, i): [number, number] => {
    const r = row + i * dir[0];
    const c = col + i * dir[1];
    grid[r]![c] = ch;
    return [r, c];
  });
  return { word, cells };
}

function emptyGrid(): string[][] {
  return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(''));
}

const MAX_BUILD_ATTEMPTS = 50;

/**
 * Lays every word out on the grid, overlapping only where letters agree, then fills the rest
 * with random letters. A word is never written over another one: when a layout dead-ends the
 * whole grid is rebuilt, and in the (practically impossible) case that no attempt fits them
 * all, the words that did not fit are left out of `placed` so the round can still be finished.
 */
export function buildGrid(words: string[]): { grid: string[][]; placed: PlacedWord[] } {
  let grid = emptyGrid();
  let placed: PlacedWord[] = [];
  for (let attempt = 0; attempt < MAX_BUILD_ATTEMPTS; attempt++) {
    grid = emptyGrid();
    placed = [];
    for (const word of words) {
      const pw = placeWord(grid, word);
      if (pw) placed.push(pw);
    }
    if (placed.length === words.length) break;
  }

  // Fill empty cells with random Hebrew letters
  for (const row of grid) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (!row[c]) row[c] = getRandomItem(HEBREW_ALPHABET);
    }
  }

  return { grid, placed };
}

export const useWordSearchStore = create<State & Actions>((set, get) => ({
  phase: 'menu',
  theme: WORD_SETS[0]!,
  grid: [],
  placed: [],
  found: new Set(),
  score: 0,

  startGame: (themeIdx) => {
    const theme = WORD_SETS[themeIdx] ?? WORD_SETS[0]!;
    const { grid, placed } = buildGrid(theme.words);
    set({ phase: 'playing', theme, grid, placed, found: new Set(), score: 0 });
  },

  // A selection counts when its letters spell a word still to be found, read either way — not
  // only on the exact cells the word was placed on. Short words also turn up inside longer ones
  // (אח inside אחות, דוד inside דודה) or by chance among the filler letters, and a child who
  // finds one there has found the word.
  submitSelection: (cells) => {
    const { phase, grid, placed, found, score } = get();
    if (phase !== 'playing' || cells.length < 2) return false;
    const letters = cells.map(([r, c]) => grid[r]?.[c] ?? '').join('');
    const reversed = [...letters].reverse().join('');

    const match = placed.find((pw) => !found.has(pw.word) && (pw.word === letters || pw.word === reversed));
    if (!match) return false;

    const newFound = new Set(found);
    newFound.add(match.word);
    set({
      // Highlight the word where the child found it.
      placed: placed.map((pw) => (pw === match ? { ...pw, cells: [...cells] } : pw)),
      found: newFound,
      score: score + 50,
      phase: newFound.size >= placed.length ? 'result' : 'playing',
    });
    return true;
  },

  resetGame: () => {
    set({ phase: 'menu', theme: WORD_SETS[0]!, grid: [], placed: [], found: new Set(), score: 0 });
  },
}));
