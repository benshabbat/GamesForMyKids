import { describe, expect, it, vi } from 'vitest';

const { speak } = vi.hoisted(() => ({ speak: vi.fn() }));
vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => ({ speak }));

import { hebrewLetters } from '@/app/games/hebrew-letters/constants/hebrewLetters';
import { useHebrewLettersStore } from '@/app/games/hebrew-letters/store/hebrewLettersStore';
import { HEBREW_ALPHABET } from '@/lib/constants/hebrewAlphabet';

const NIKUD = /[\u05B0-\u05C7]/;
const stripNikud = (s: string) => s.replace(/[\u0591-\u05C7]/g, '');
const FINALS = new Set(['ך', 'ם', 'ן', 'ף', 'ץ']);

describe('hebrew-letters data', () => {
  it('covers the 22 letters in order', () => {
    expect(hebrewLetters.map((l) => l.letter)).toEqual([...HEBREW_ALPHABET]);
  });

  it('gives every letter name a pointed form for TTS that spells the displayed name', () => {
    for (const l of hebrewLetters) {
      expect(l.pronunciationNikud, l.name).toMatch(NIKUD);
      expect(stripNikud(l.pronunciationNikud), l.name).toBe(l.pronunciation);
    }
  });

  it('has example words that start with the letter and use final forms only at the end', () => {
    for (const l of hebrewLetters) {
      for (const word of l.examples) {
        expect(word.startsWith(l.letter), `${l.letter}: ${word}`).toBe(true);
        [...word].slice(0, -1).forEach((ch) => expect(FINALS.has(ch), `${word}: ${ch}`).toBe(false));
      }
    }
  });
});

describe('hebrew-letters audio', () => {
  it('says the pointed letter name, so ב is "bet" and not "bayit"', () => {
    const bet = hebrewLetters.find((l) => l.letter === 'ב')!;
    useHebrewLettersStore.getState().selectLetter(bet);
    useHebrewLettersStore.getState().playLetterSound(bet.letter);
    expect(speak).toHaveBeenLastCalledWith(`הָאוֹת ${bet.pronunciationNikud}`, { interrupt: true });
  });
});
