import type { LetterSlice } from './slices/letterSlice';
import type { AudioSlice } from './slices/audioSlice';
import type { DrawingSlice } from './slices/drawingSlice';
import type { PracticeSlice } from './slices/practiceSlice';
import type { StatsSlice } from './slices/statsSlice';

// Each slice file declares its own state + actions; the store is their combination.
export type HebrewLettersStore = LetterSlice & AudioSlice & DrawingSlice & PracticeSlice & StatsSlice;

// ── State (data fields only, for selectors) ────────────────
export type HebrewLettersState = Pick<
  HebrewLettersStore,
  | 'currentLetter'
  | 'completedLetters'
  | 'isAudioEnabled'
  | 'drawingState'
  | 'practiceState'
  | 'encouragementState'
  | 'learningStats'
>;
