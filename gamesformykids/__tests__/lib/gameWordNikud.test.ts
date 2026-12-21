import { describe, expect, it } from 'vitest';
import { HEBREW_WORD_NIKUD } from '@/lib/constants/hebrewWords';
import { CROSSWORD_PUZZLES } from '@/app/games/crossword/data/puzzles';
import { ANSWER_NIKUD } from '@/app/games/crossword/data/answerNikud';
import { MAZE_WORDS, MAZE_WORD_NIKUD } from '@/lib/constants/wordMazeWords';
import { LETTER_RACE_WORDS, useLetterRaceStore } from '@/app/games/letter-race/letterRaceStore';
import { CUSTOMERS, ITEMS_FOR_SHELF, orderSpeech } from '@/app/games/market-game/marketData';
import { INGREDIENTS, RECIPES } from '@/app/games/cooking-game/cookingData';
import { amountPhrase, countWord, withNikud } from '@/app/games/cooking-game/cookingPhrases';

const NIKUD = /[\u0591-\u05C7]/;
const stripNikud = (s: string) => s.replace(/[\u0591-\u05C7]/g, '');
/** The word's consonants, ignoring the letters that only mark vowels. */
const consonants = (s: string) => stripNikud(s).replace(/[^\u05D0-\u05EA]|[אוי]/g, '');

/** Hebrew words of a spoken phrase that TTS would get without nikud. */
const unpointed = (text: string) =>
  text.split(/[^\u05D0-\u05EA\u0591-\u05C7]+/).filter((w) => w && !NIKUD.test(w));

/** `pointed` is a niqqud form of `word`. */
function expectPointed(word: string, pointed: string | undefined) {
  expect(pointed, `${word} has no nikud form`).toBeDefined();
  expect(pointed, word).toMatch(NIKUD);
  expect(consonants(pointed!), `${word} → ${pointed}`).toBe(consonants(word));
}

describe('game TTS words come from HEBREW_WORD_NIKUD', () => {
  it('every dictionary entry is a niqqud form of its key', () => {
    for (const [word, pointed] of Object.entries(HEBREW_WORD_NIKUD)) expectPointed(word, pointed);
  });

  it('crossword: every answer of every puzzle', () => {
    for (const { clues } of CROSSWORD_PUZZLES) {
      for (const { answer } of clues) expectPointed(answer, ANSWER_NIKUD[answer]);
    }
  });

  it('word-maze: every word of every level', () => {
    for (const word of Object.values(MAZE_WORDS).flat()) expectPointed(word, MAZE_WORD_NIKUD[word]);
  });

  it('letter-race: every word, and the question speaks it pointed', () => {
    for (const { word } of LETTER_RACE_WORDS) expectPointed(word, HEBREW_WORD_NIKUD[word]);
    for (let i = 0; i < 50; i++) {
      useLetterRaceStore.getState().abandonGame(); // draws a fresh question
      const { word, spoken } = useLetterRaceStore.getState().q;
      expect(spoken).toBe(HEBREW_WORD_NIKUD[word as keyof typeof HEBREW_WORD_NIKUD]);
    }
  });

  it('market: every item, in every order size, and every customer name it points', () => {
    // These two names were always spoken as typed.
    const plainNames = new Set(['מיה', 'לי']);
    for (const customer of CUSTOMERS) {
      for (const item of ITEMS_FOR_SHELF) {
        for (let count = 1; count <= 20; count++) {
          const speech = orderSpeech({ ...customer, order: { item, count } });
          expect(unpointed(speech).filter((w) => !plainNames.has(w)), speech).toEqual([]);
        }
      }
    }
  });

  it('cooking: every amount, remaining count and recipe name it says', () => {
    for (const key of Object.keys(INGREDIENTS)) {
      for (let count = 1; count <= 5; count++) {
        expect(unpointed(withNikud(amountPhrase(key, count))), `${key} ×${count}`).toEqual([]);
        expect(unpointed(withNikud(countWord(count, INGREDIENTS[key]!.fem))), `${key} ${count} left`).toEqual([]);
      }
    }
    for (const recipe of RECIPES) expect(unpointed(withNikud(recipe.name)), recipe.name).toEqual([]);
  });
});
