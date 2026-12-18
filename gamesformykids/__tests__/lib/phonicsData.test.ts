import { describe, it, expect } from 'vitest';
import { PHONICS_ITEMS, PHONICS_PROMPTS, SAME_SOUND_GROUPS } from '@/lib/constants/gameData/phonics';
import { HEBREW_ALPHABET } from '@/lib/constants/hebrewAlphabet';
import { LETTER_PICTURE_WORDS } from '@/lib/constants/hebrewWords';
import { generateUniqueGroupOptions } from '@/lib/utils/game/gameUtils';

const HEBREW_LETTER = /[\u05D0-\u05EA]/;
const NIKUD = /[\u05B0-\u05C7]/;

describe('phonics cards', () => {
  it('has one card per letter of the 22', () => {
    expect(PHONICS_ITEMS.map((item) => item.hebrew).sort()).toEqual([...HEBREW_ALPHABET].sort());
    expect(new Set(PHONICS_ITEMS.map((item) => item.name)).size).toBe(22);
  });

  it('gives each letter its kamatz syllable as the pointed form', () => {
    for (const item of PHONICS_ITEMS) {
      // "בבבב"-style repeated bare letters cannot be pronounced by TTS.
      expect(item.hebrewNikud!.match(new RegExp(HEBREW_LETTER, 'g'))).toEqual([item.hebrew]);
      expect(item.hebrewNikud).toMatch(NIKUD);
    }
  });

  it('asks which letter the picture word starts with', () => {
    for (const item of PHONICS_ITEMS) {
      const picture = LETTER_PICTURE_WORDS.find((w) => w.letter === item.hebrew)!;
      expect(picture.word.startsWith(item.hebrew)).toBe(true);
      expect(item.emoji).toBe(picture.emoji);
      expect(PHONICS_PROMPTS[item.name]).toBe(`מֵאֵיזוֹ אוֹת מַתְחִילָה הַמִּלָּה ${picture.word}?`);
    }
  });

  it('puts letters that sound alike in one group, and every other letter in its own', () => {
    const groupOf = (letter: string) => PHONICS_ITEMS.find((item) => item.hebrew === letter)!.group;
    for (const group of SAME_SOUND_GROUPS) {
      expect(new Set(group.map(groupOf)).size, group.join('')).toBe(1);
    }
    const grouped = new Set(SAME_SOUND_GROUPS.flat());
    const loners = PHONICS_ITEMS.filter((item) => !grouped.has(item.hebrew)).map((item) => item.group);
    expect(new Set(loners).size).toBe(loners.length);
  });

  it('never offers a same-sounding letter as a wrong answer', () => {
    for (const answer of PHONICS_ITEMS) {
      for (let round = 0; round < 20; round++) {
        const options = generateUniqueGroupOptions(answer, PHONICS_ITEMS, 4, 'group');
        expect(options).toContain(answer);
        expect(new Set(options.map((o) => o.group)).size, `${answer.hebrew}: ${options.map((o) => o.hebrew)}`).toBe(options.length);
      }
    }
  });
});
