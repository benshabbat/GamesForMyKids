'use client';
import { HEBREW_ALPHABET, hebrewLetterName } from '@/lib/constants/hebrewAlphabet';
import { create } from 'zustand';

export const ALEF_BET = HEBREW_ALPHABET;
const MAX_HEIGHT = 7;

/**
 * Reaching this letter wins. Letters only merge with the one under them in the same column, so a
 * column works like a binary counter: building letter n out of the starting letters (א–ד) needs
 * up to n−3 letters stacked at once. With 7 rows the very best a column can ever make is about י,
 * so the old target ת could never be reached; ח takes ~64 well-placed drops.
 */
export const WIN_LETTER = 'ח';
export const WIN_LETTER_NAME = 'חֵית';

function nextLetter(letter: string): string | null {
  const idx = ALEF_BET.indexOf(letter);
  if (idx === -1 || idx === ALEF_BET.length - 1) return null;
  return ALEF_BET[idx + 1] ?? null;
}

function randomStartLetter(): string {
  const poolSize = Math.min(4, ALEF_BET.length);
  return ALEF_BET[Math.floor(Math.random() * poolSize)] ?? 'א';
}

function mergeColumn(col: string[]): { col: string[]; merged: boolean; mergedLetter: string | null } {
  if (col.length < 2) return { col, merged: false, mergedLetter: null };
  const top = col[col.length - 1];
  const second = col[col.length - 2];
  if (top && second && top === second) {
    const next = nextLetter(top);
    const newCol = [...col.slice(0, col.length - 2)];
    if (next) newCol.push(next);
    return { col: newCol, merged: true, mergedLetter: next };
  }
  return { col, merged: false, mergedLetter: null };
}

interface LetterMergeState {
  phase: 'idle' | 'playing' | 'result';
  columns: string[][];
  nextLetterVal: string;
  score: number;
  maxLetterReached: string;
  won: boolean;
  lastMerged: string | null;
  speakText: string | null;
}
interface LetterMergeActions {
  startGame: () => void;
  dropLetter: (colIndex: number) => void;
  reset: () => void;
  clearSpeakText: () => void;
}

function freshBoardState() {
  return {
    columns: [[], [], [], [], []] as string[][],
    nextLetterVal: randomStartLetter(),
    score: 0,
    maxLetterReached: 'א',
    won: false,
    lastMerged: null,
    speakText: null,
  };
}

export const useLetterMergeStore = create<LetterMergeState & LetterMergeActions>((set, get) => ({
  phase: 'idle',
  ...freshBoardState(),

  startGame: () => set({ phase: 'playing', ...freshBoardState() }),

  dropLetter: (colIndex: number) => {
    const { phase, columns, nextLetterVal, score, maxLetterReached } = get();
    if (phase !== 'playing') return;
    const col = columns[colIndex];
    if (!col || col.length >= MAX_HEIGHT) return;

    let newColumns = columns.map((c, i) => i === colIndex ? [...c, nextLetterVal] : [...c]);
    let totalScore = score;
    let newMax = maxLetterReached;
    let lastMergedLetter: string | null = null;
    let won = false;

    // Cascade merge in the dropped column
    let merging = true;
    while (merging) {
      const result = mergeColumn(newColumns[colIndex] ?? []);
      merging = result.merged;
      if (merging) {
        newColumns = newColumns.map((c, i) => i === colIndex ? result.col : c);
        const merged = result.mergedLetter;
        if (merged) {
          lastMergedLetter = merged;
          const mergedIdx = ALEF_BET.indexOf(merged);
          totalScore += (mergedIdx + 1) * 10;
          if (mergedIdx > ALEF_BET.indexOf(newMax)) newMax = merged;
          if (mergedIdx >= ALEF_BET.indexOf(WIN_LETTER)) { won = true; merging = false; }
        }
      }
    }

    // Check game over: any column exceeds MAX_HEIGHT
    const gameOver = !won && newColumns.some(c => c.length >= MAX_HEIGHT);

    set({
      columns: newColumns,
      nextLetterVal: randomStartLetter(),
      score: totalScore,
      maxLetterReached: newMax,
      lastMerged: lastMergedLetter,
      speakText: lastMergedLetter ? hebrewLetterName(lastMergedLetter) : null,
      ...(won || gameOver ? { phase: 'result', won } : {}),
    });
  },

  reset: () => set({ phase: 'idle', ...freshBoardState() }),

  clearSpeakText: () => set({ speakText: null }),
}));
