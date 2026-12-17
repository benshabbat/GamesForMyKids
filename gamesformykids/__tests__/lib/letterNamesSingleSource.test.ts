import { describe, it, expect } from 'vitest';
import { HEBREW_LETTER_NAMES, hebrewLetterName } from '@/lib/constants/hebrewAlphabet';
import { ALL_LETTERS } from '@/lib/constants/gameData/basicData/letters';
import { HEBREW_LETTER_PATHS } from '@/lib/constants/gameData/hebrewLetterPaths';
import { DICE_TYPES } from '@/app/games/dice/diceData';
import { hebrewLetters } from '@/app/games/hebrew-letters/constants/hebrewLetters';

const stripNikud = (s: string) => s.replace(/[\u0591-\u05C7]/g, '');

// Every game must say (and show) the same name for a letter, so all of them read it from
// HEBREW_LETTER_NAMES instead of keeping their own spelling.
describe('Hebrew letter names come from one source', () => {
  it('uses the Academy names (וָו, חֵית, טֵית, סָמֶךְ, צָדִי)', () => {
    expect([HEBREW_LETTER_NAMES['ו'], HEBREW_LETTER_NAMES['ח'], HEBREW_LETTER_NAMES['ט'], HEBREW_LETTER_NAMES['ס'], HEBREW_LETTER_NAMES['צ']])
      .toEqual(['וָו', 'חֵית', 'טֵית', 'סָמֶךְ', 'צָדִי']);
  });

  it('the letters deck speaks each glyph by its shared name, finals included', () => {
    for (const item of ALL_LETTERS) expect(item.hebrewNikud).toBe(hebrewLetterName(item.hebrew));
  });

  it('letter tracing, dice and the letters hub agree with the shared names', () => {
    for (const path of HEBREW_LETTER_PATHS) expect(path.name).toBe(hebrewLetterName(path.char));
    DICE_TYPES.letters.faces.forEach((face, i) => expect(DICE_TYPES.letters.tts[i]).toBe(hebrewLetterName(face)));
    for (const l of hebrewLetters) {
      expect(l.pronunciationNikud).toBe(hebrewLetterName(l.letter));
      expect(l.pronunciation).toBe(stripNikud(hebrewLetterName(l.letter)));
    }
  });
});
