import { describe, it, expect } from 'vitest';
import { PHONICS_QUESTIONS, SAME_SOUND_LETTERS, phonicsSpeech } from '@/lib/quiz/data/phonics';
import { HEBREW_ALPHABET } from '@/lib/constants/hebrewAlphabet';
import { LETTER_PICTURE_WORDS } from '@/lib/constants/hebrewWords';

const HEBREW_LETTER = /[\u05D0-\u05EA]/;
const NIKUD = /[\u05B0-\u05C7]/;

describe('phonics questions', () => {
  it('covers the 22 letters once each', () => {
    expect(PHONICS_QUESTIONS.map(q => q.letter).sort()).toEqual([...HEBREW_ALPHABET].sort());
  });

  it('reads a vocalized syllable of the letter, then the picture word', () => {
    for (const q of PHONICS_QUESTIONS) {
      // "בבבב"-style repeated bare letters cannot be pronounced by TTS.
      expect(q.syllable.match(new RegExp(HEBREW_LETTER, 'g'))).toEqual([q.letter]);
      expect(q.syllable).toMatch(NIKUD);
      expect(q.word.startsWith(q.letter)).toBe(true);
      expect(phonicsSpeech(q)).toBe(`${q.syllable}, ${q.word}`);
    }
  });

  it('shows the picture of the word it reads', () => {
    for (const q of PHONICS_QUESTIONS) {
      const picture = LETTER_PICTURE_WORDS.find(w => w.letter === q.letter);
      expect({ word: q.word, emoji: q.emoji }).toEqual({ word: picture?.word, emoji: picture?.emoji });
    }
  });

  it('offers three different wrong letters, none sounding like the answer', () => {
    const sameSound = (a: string, b: string) =>
      SAME_SOUND_LETTERS.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    for (const q of PHONICS_QUESTIONS) {
      expect(new Set([q.letter, ...q.wrongOptions]).size, `question ${q.letter}`).toBe(4);
      for (const wrong of q.wrongOptions) {
        expect(HEBREW_ALPHABET).toContain(wrong);
        expect(sameSound(q.letter, wrong), `${q.letter} vs ${wrong}`).toBe(false);
      }
    }
  });
});
