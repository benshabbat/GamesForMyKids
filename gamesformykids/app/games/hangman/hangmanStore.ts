'use client';
import { HEBREW_ALPHABET, toRegularLetter } from '@/lib/constants/hebrewAlphabet';
import { create } from 'zustand';
import { WORD_CATEGORIES, CATEGORY_NAMES, type WordEntry } from './data/wordCategories';
import { getRandomItem } from '@/lib/utils';

export const MAX_WRONG = 6;

// The on-screen alphabet has only regular letters, so a guess of מ must also reveal a final ם
// (and כ→ך, נ→ן, פ→ף, צ→ץ). Comparing raw characters left every word ending in a final letter
// impossible to finish.
/** Whether guessing `letter` (a regular form) uncovers at least one letter of `word`. */
export function wordHasLetter(word: string, letter: string): boolean {
  return [...word].some((ch) => toRegularLetter(ch) === letter);
}

/** Whether every letter of `word` has been uncovered by the guesses so far. */
export function isWordRevealed(word: string, guessed: ReadonlySet<string>): boolean {
  return [...word].every((ch) => guessed.has(toRegularLetter(ch)));
}

/** The word as shown to the player: guessed letters in their written form, '_' for the rest. */
export function maskWord(word: string, guessed: ReadonlySet<string>): string[] {
  return [...word].map((ch) => (guessed.has(toRegularLetter(ch)) ? ch : '_'));
}

type Phase = 'menu' | 'playing' | 'won' | 'lost';

interface State {
  phase: Phase;
  categoryName: string;
  entry: WordEntry;
  guessed: Set<string>;
  wrongCount: number;
  score: number;
  streak: number;
  alphabet: string[];
  /** Words already played in this category run, so "מילה נוספת" does not bring one back. */
  usedWords: string[];
}

interface Actions {
  startGame: (categoryName: string) => void;
  guessLetter: (letter: string) => void;
  nextWord: () => void;
  resetGame: () => void;
}

function pickRandom<T>(arr: T[]): T {
  return getRandomItem(arr);
}

/**
 * A word of the category not played yet in this run. Once all have been played the run starts
 * over — still never the word just played. (Picking with replacement gave the same word again
 * right after it was solved, 1 time in 20.)
 */
export function pickFreshEntry(words: WordEntry[], usedWords: readonly string[], lastWord: string): WordEntry {
  const fresh = words.filter((w) => !usedWords.includes(w.word));
  if (fresh.length > 0) return pickRandom(fresh);
  const notLast = words.filter((w) => w.word !== lastWord);
  return pickRandom(notLast.length > 0 ? notLast : words);
}

export const useHangmanStore = create<State & Actions>((set, get) => ({
  phase: 'menu',
  categoryName: '',
  entry: { word: '', hint: '' },
  guessed: new Set(),
  wrongCount: 0,
  score: 0,
  streak: 0,
  alphabet: [...HEBREW_ALPHABET],
  usedWords: [],

  startGame: (categoryName) => {
    const words = WORD_CATEGORIES[categoryName];
    if (!words || words.length === 0) return;
    const entry = pickRandom(words);
    set({ phase: 'playing', categoryName, entry, guessed: new Set(), wrongCount: 0, usedWords: [entry.word] });
  },

  guessLetter: (letter) => {
    const { phase, entry, guessed, wrongCount, score, streak } = get();
    if (phase !== 'playing' || guessed.has(letter)) return;

    const newGuessed = new Set(guessed);
    newGuessed.add(letter);

    const isCorrect = wordHasLetter(entry.word, letter);
    const newWrong = isCorrect ? wrongCount : wrongCount + 1;

    const allRevealed = isWordRevealed(entry.word, newGuessed);

    if (allRevealed) {
      const bonus = (MAX_WRONG - newWrong) * 10;
      set({ guessed: newGuessed, wrongCount: newWrong, phase: 'won', score: score + 50 + bonus, streak: streak + 1 });
    } else if (newWrong >= MAX_WRONG) {
      set({ guessed: newGuessed, wrongCount: newWrong, phase: 'lost', streak: 0 });
    } else {
      set({ guessed: newGuessed, wrongCount: newWrong });
    }
  },

  nextWord: () => {
    const { categoryName, usedWords, entry: last } = get();
    const words = WORD_CATEGORIES[categoryName];
    if (!words || words.length === 0) return;
    const played = usedWords.includes(last.word) ? usedWords : [...usedWords, last.word];
    const entry = pickFreshEntry(words, played, last.word);
    // A new run of the category starts once every word has been played.
    const run = played.length >= words.length ? [] : played;
    set({ phase: 'playing', entry, guessed: new Set(), wrongCount: 0, usedWords: [...run, entry.word] });
  },

  resetGame: () => {
    const cat = pickRandom(CATEGORY_NAMES);
    set({ phase: 'menu', categoryName: cat, score: 0, streak: 0, guessed: new Set(), wrongCount: 0, usedWords: [] });
  },
}));
