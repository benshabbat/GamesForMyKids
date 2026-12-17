'use client';
import { HEBREW_ALPHABET, toRegularLetter } from '@/lib/constants/hebrewAlphabet';
import { create } from 'zustand';
import { shuffle } from '@/lib/utils';

export interface FloatingLetter {
  id: string;
  letter: string;
  x: number;
  y: number;
  isCorrectNext: boolean;
  shaking: boolean;
}

interface WordClickerState {
  phase: 'idle' | 'playing' | 'result';
  words: string[];
  wordIndex: number;
  currentLetterIndex: number;
  /** Words built without a single wrong tap — every word is finished eventually, so counting
   *  finished words would always give a perfect score. */
  score: number;
  /** Whether the current word has had a wrong tap. */
  wordHadMistake: boolean;
  floatingLetters: FloatingLetter[];
  feedback: 'correct' | 'wrong' | null;
  wordComplete: boolean;
}

interface WordClickerActions {
  startGame: () => void;
  tapLetter: (id: string) => void;
  nextWord: () => void;
  clearFeedback: () => void;
  clearShaking: () => void;
  reset: () => void;
}

const WORD_LIST = [
  'שמש', 'ירח', 'כלב', 'פרח', 'גזר', 'ספר', 'ילד', 'ים',
  'שלום', 'תפוח', 'ילדה', 'ספינה', 'בית', 'ענן', 'עץ',
  'פיל', 'דג', 'סוס', 'דב', 'חתול',
];

// Niqqud form of each word above, for correct TTS pronunciation only —
// the plain WORD_LIST strings drive the letter-by-letter tap gameplay and must stay unpointed.
export const WORD_PRONUNCIATIONS: Record<string, string> = {
  'שמש': 'שֶׁמֶשׁ', 'ירח': 'יָרֵחַ', 'כלב': 'כֶּלֶב', 'פרח': 'פֶּרַח',
  'גזר': 'גֶּזֶר', 'ספר': 'סֵפֶר', 'ילד': 'יֶלֶד', 'ים': 'יָם',
  'שלום': 'שָׁלוֹם', 'תפוח': 'תַּפּוּחַ', 'ילדה': 'יַלְדָּה', 'ספינה': 'סְפִינָה',
  'בית': 'בַּיִת', 'ענן': 'עָנָן', 'עץ': 'עֵץ',
  'פיל': 'פִּיל', 'דג': 'דָּג', 'סוס': 'סוּס', 'דב': 'דֹּב', 'חתול': 'חָתוּל',
};


function buildFloatingLetters(word: string): FloatingLetter[] {
  const wordLetters = word.split('').map((letter, i) => ({
    id: `w-${i}-${letter}`,
    letter,
    x: 0,
    y: 0,
    isCorrectNext: i === 0,
    shaking: false,
  }));

  const distractors: FloatingLetter[] = [];
  // Leave out the regular form of a final letter in the word too: offering מ next to the ם of
  // שלום turns the round into a final-letter trick question for a young child.
  const inWord = new Set([...word].map(toRegularLetter));
  const pool = HEBREW_ALPHABET.filter(l => !inWord.has(l));
  const shuffledPool = shuffle(pool).slice(0, 3);
  shuffledPool.forEach((letter, i) => {
    distractors.push({
      id: `d-${i}-${letter}`,
      letter,
      x: 0,
      y: 0,
      isCorrectNext: false,
      shaking: false,
    });
  });

  return shuffle([...wordLetters, ...distractors]);
}

export const useWordClickerStore = create<WordClickerState & WordClickerActions>((set, get) => ({
  phase: 'idle',
  words: [],
  wordIndex: 0,
  currentLetterIndex: 0,
  score: 0,
  wordHadMistake: false,
  floatingLetters: [],
  feedback: null,
  wordComplete: false,

  startGame: () => {
    const words = shuffle(WORD_LIST).slice(0, 8);
    const firstWord = words[0] ?? WORD_LIST[0] ?? 'שמש';
    set({
      phase: 'playing',
      words,
      wordIndex: 0,
      currentLetterIndex: 0,
      score: 0,
      wordHadMistake: false,
      floatingLetters: buildFloatingLetters(firstWord),
      feedback: null,
      wordComplete: false,
    });
  },

  tapLetter: (id: string) => {
    const { words, wordIndex, currentLetterIndex, floatingLetters, score, wordComplete, wordHadMistake } = get();
    // The finished word stays on screen for a pause before nextWord(); taps during it must be
    // ignored, otherwise re-tapping the last letter completes (and scores) the word again.
    if (wordComplete) return;
    const word = words[wordIndex];
    if (!word) return;
    const expectedLetter = word[currentLetterIndex];
    const tapped = floatingLetters.find(l => l.id === id);
    if (!tapped) return;

    if (tapped.letter === expectedLetter) {
      const nextIndex = currentLetterIndex + 1;
      const wordDone = nextIndex >= word.length;

      if (wordDone) {
        set({ feedback: 'correct', score: wordHadMistake ? score : score + 1, wordComplete: true });
      } else {
        const updatedLetters = floatingLetters.map(l => ({
          ...l,
          isCorrectNext: l.id !== id && l.letter === word[nextIndex],
          shaking: false,
        }));
        set({ currentLetterIndex: nextIndex, floatingLetters: updatedLetters, feedback: 'correct' });
      }
    } else {
      const updatedLetters = floatingLetters.map(l =>
        l.id === id ? { ...l, shaking: true } : l
      );
      set({ floatingLetters: updatedLetters, feedback: 'wrong', wordHadMistake: true });
    }
  },

  nextWord: () => {
    const { words, wordIndex } = get();
    const nextWordIndex = wordIndex + 1;
    if (nextWordIndex >= words.length) {
      set({ phase: 'result', wordComplete: false, feedback: null });
      return;
    }
    const nextWord = words[nextWordIndex] ?? '';
    set({
      wordIndex: nextWordIndex,
      currentLetterIndex: 0,
      floatingLetters: buildFloatingLetters(nextWord),
      wordHadMistake: false,
      feedback: null,
      wordComplete: false,
    });
  },

  clearFeedback: () => set({ feedback: null }),

  clearShaking: () => set(s => ({
    floatingLetters: s.floatingLetters.map(l => ({ ...l, shaking: false })),
    feedback: null,
  })),

  reset: () => set({
    phase: 'idle',
    words: [],
    wordIndex: 0,
    currentLetterIndex: 0,
    score: 0,
    wordHadMistake: false,
    floatingLetters: [],
    feedback: null,
    wordComplete: false,
  }),
}));
