import { describe, it, expect } from 'vitest';
import { shuffleLetters, WORD_PUZZLES } from '@/app/games/word-builder/data/words';

describe('shuffleLetters', () => {
  it('keeps the same letters and never returns the original order', () => {
    for (const { word } of WORD_PUZZLES) {
      if (word.length < 2 || new Set(word).size < 2) continue;
      for (let i = 0; i < 20; i++) {
        const out = shuffleLetters(word);
        expect([...out].sort()).toEqual(word.split('').sort());
        expect(out.join('')).not.toBe(word);
      }
    }
  });

  it('leaves fewer than a third of 4+ letter words in place', () => {
    for (let i = 0; i < 50; i++) {
      const out = shuffleLetters('אבגדה');
      const fixed = out.filter((l, idx) => l === 'אבגדה'[idx]).length;
      expect(fixed).toBeLessThan(2);
    }
  });

  it('terminates for words made of one repeated letter', () => {
    expect(shuffleLetters('וו')).toEqual(['ו', 'ו']);
  });
});
