import { describe, it, expect } from 'vitest';
import { WAVE_DATA } from '@/app/games/letter-defender/letterDefenderConfig';

const FINAL_FORMS: Record<string, string> = { כ: 'ך', מ: 'ם', נ: 'ן', פ: 'ף', צ: 'ץ' };

function letterDiff(a: string, b: string): number {
  let d = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
  return d;
}

describe('letter-defender words', () => {
  it.each(WAVE_DATA)('enemies of $targetWord are one letter away from it', ({ targetWord, enemyWords }) => {
    expect(new Set(enemyWords).size).toBe(enemyWords.length);
    for (const w of enemyWords) {
      expect(w).toHaveLength(targetWord.length);
      expect(letterDiff(w, targetWord)).toBe(1);
    }
  });

  it('uses final letters only at the end of a word', () => {
    for (const { targetWord, enemyWords } of WAVE_DATA) {
      for (const w of [targetWord, ...enemyWords]) {
        const last = w.at(-1)!;
        expect(Object.keys(FINAL_FORMS)).not.toContain(last);
        for (const ch of w.slice(0, -1)) expect(Object.values(FINAL_FORMS)).not.toContain(ch);
      }
    }
  });

  it('gives every target a vowelled spoken form', () => {
    for (const { targetWord, spoken } of WAVE_DATA) {
      expect(spoken.replace(/[\u0591-\u05C7]/g, '')).toBe(targetWord);
    }
  });
});
