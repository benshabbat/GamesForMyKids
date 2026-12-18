import { describe, it, expect } from 'vitest';
import { GAME_ITEMS_MAP } from '@/lib/constants/gameItemsMap';
import { HEBREW_WORD_NIKUD } from '@/lib/constants/hebrewWords';
import { WORD_BANK } from '@/lib/quiz/data/word-chain';

const POINTS = /[\u05B0-\u05BC\u05C1\u05C2\u05C7]/;
const stripNikud = (s: string) => s.replace(/[\u0591-\u05C7]/g, '');

/** Pointed words in which a ש has neither a shin dot nor a sin dot (TTS has to guess). */
function shinWithoutDot(text: string): string[] {
  return text.split(/[^\u05D0-\u05EA\u0591-\u05C7]+/).filter(
    (word) => POINTS.test(word) && /\u05E9(?![\u0591-\u05C7]*[\u05C1\u05C2])/.test(word),
  );
}

/** The word's consonants, ignoring spacing, punctuation and the letters that only mark vowels. */
const consonants = (s: string) => stripNikud(s).replace(/[^\u05D0-\u05EA]|[אוי]/g, '');

const deckItems = Object.entries(GAME_ITEMS_MAP).flatMap(([game, items]) =>
  (items ?? []).map((item) => ({ game, ...item })),
);

describe('Hebrew nikud quality', () => {
  it('every ש in pointed card, word-bank and word-chain text has a shin or sin dot', () => {
    const texts = [
      ...deckItems.map((i) => i.hebrewNikud ?? ''),
      ...Object.values(HEBREW_WORD_NIKUD),
      ...WORD_BANK,
    ];
    expect(texts.flatMap(shinWithoutDot)).toEqual([]);
  });

  it('each card reads aloud the word it shows, not a transliteration of something else', () => {
    const mismatched = deckItems
      .filter((i) => i.hebrewNikud && i.hebrew.length > 1)
      .filter((i) => consonants(i.hebrew) !== consonants(i.hebrewNikud!))
      .map((i) => `${i.game}/${i.name}: ${i.hebrew} ≠ ${i.hebrewNikud}`);
    expect(mismatched).toEqual([]);
  });
});
