import { beforeEach, describe, expect, it } from 'vitest';
import { useHangmanStore, pickFreshEntry } from '@/app/games/hangman/hangmanStore';
import { WORD_CATEGORIES } from '@/app/games/hangman/data/wordCategories';

const store = useHangmanStore;
const CATEGORY = 'חיות';
const words = WORD_CATEGORIES[CATEGORY]!;

beforeEach(() => store.getState().resetGame());

describe('hangman "מילה נוספת"', () => {
  it('goes through every word of the category before any comes back', () => {
    store.getState().startGame(CATEGORY);
    const seen = [store.getState().entry.word];
    for (let i = 1; i < words.length; i++) {
      store.getState().nextWord();
      seen.push(store.getState().entry.word);
    }
    expect(new Set(seen).size).toBe(words.length);
  });

  it('never gives the word just played, also after the category starts over', () => {
    store.getState().startGame(CATEGORY);
    let last = store.getState().entry.word;
    for (let i = 0; i < words.length * 3; i++) {
      store.getState().nextWord();
      const now = store.getState().entry.word;
      expect(now).not.toBe(last);
      last = now;
    }
  });

  it('a new category, or going back to the menu, starts a fresh run', () => {
    const other = Object.keys(WORD_CATEGORIES).find(c => c !== CATEGORY)!;
    store.getState().startGame(CATEGORY);
    store.getState().nextWord();
    store.getState().startGame(other);
    expect(store.getState().usedWords).toEqual([store.getState().entry.word]);

    store.getState().resetGame();
    expect(store.getState().usedWords).toEqual([]);
  });

  it('pickFreshEntry only picks unplayed words while there are any', () => {
    const played = words.slice(0, -1).map(w => w.word);
    for (let i = 0; i < 20; i++) expect(pickFreshEntry(words, played, played.at(-1)!)).toBe(words.at(-1));
  });
});
