import { beforeEach, describe, expect, it } from 'vitest';
import { WORD_CATEGORIES } from '@/app/games/hangman/data/wordCategories';
import { useHangmanStore, isWordRevealed, maskWord, wordHasLetter } from '@/app/games/hangman/hangmanStore';
import { HEBREW_ALPHABET, toRegularLetter } from '@/lib/constants/hebrewAlphabet';

const ENTRIES = Object.entries(WORD_CATEGORIES).flatMap(([category, words]) =>
  words.map((entry) => ({ category, ...entry })),
);
const FINALS = new Set(['ך', 'ם', 'ן', 'ף', 'ץ']);
const HAS_FINAL_FORM = new Set(['כ', 'מ', 'נ', 'פ', 'צ']);

describe('hangman word list', () => {
  it('uses plain Hebrew letters, final forms only at the end and never a regular form there', () => {
    for (const { word } of ENTRIES) {
      const letters = [...word];
      expect(word, word).toMatch(/^[\u05D0-\u05EA]+$/);
      letters.slice(0, -1).forEach((ch) => expect(FINALS.has(ch), `${word}: final ${ch} mid-word`).toBe(false));
      expect(HAS_FINAL_FORM.has(letters[letters.length - 1]!), `${word}: should end in a final form`).toBe(false);
    }
  });

  it('keeps words short enough for the letter slots to fit a 320px phone', () => {
    for (const { word } of ENTRIES) expect([...word].length, word).toBeLessThanOrEqual(8);
  });

  it('never gives the answer away in the hint, and has no duplicates in a category', () => {
    for (const { word, hint } of ENTRIES) expect(hint.includes(word), `${word}: "${hint}"`).toBe(false);
    for (const [category, words] of Object.entries(WORD_CATEGORIES)) {
      expect(new Set(words.map((w) => w.word)).size, category).toBe(words.length);
    }
  });
});

describe('hangman final letters', () => {
  it('a regular-letter guess uncovers its final form', () => {
    expect(wordHasLetter('ינשוף', 'פ')).toBe(true);
    expect(maskWord('ינשוף', new Set(['פ']))).toEqual(['_', '_', '_', '_', 'ף']);
    expect(isWordRevealed('לחם', new Set(['ל', 'ח', 'מ']))).toBe(true);
  });

  beforeEach(() => {
    useHangmanStore.setState({ phase: 'menu', score: 0, streak: 0, guessed: new Set(), wrongCount: 0 });
  });

  it.each(ENTRIES.map((e) => [e.word, e] as const))('"%s" can be won with the on-screen alphabet', (_word, entry) => {
    useHangmanStore.getState().startGame(entry.category);
    useHangmanStore.setState({ entry: { word: entry.word, hint: entry.hint } });

    const needed = [...new Set([...entry.word].map(toRegularLetter))];
    for (const letter of needed) {
      expect(HEBREW_ALPHABET).toContain(letter);
      useHangmanStore.getState().guessLetter(letter);
    }

    expect(useHangmanStore.getState().phase).toBe('won');
    expect(useHangmanStore.getState().wrongCount).toBe(0);
  });
});
