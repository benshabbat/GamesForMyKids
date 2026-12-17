import { describe, expect, it } from 'vitest';
import { RACER_QUESTIONS, TOTAL_CHECKPOINTS } from '@/app/games/hebrew-racer/hebrewRacerData';

const stripNikud = (s: string) => s.replace(/[\u0591-\u05C7]/g, '');

describe('hebrew-racer questions', () => {
  it('has four distinct options per question, the answer among them', () => {
    for (const q of RACER_QUESTIONS) {
      const options = [q.answer, ...q.wrongOptions];
      expect(new Set(options).size, q.question).toBe(4);
    }
  });

  it('never states the answer inside the question', () => {
    for (const q of RACER_QUESTIONS) {
      expect(stripNikud(q.question).includes(stripNikud(q.answer)), q.question).toBe(false);
    }
  });

  it('has unique ids and enough questions for a full race without repeats', () => {
    expect(new Set(RACER_QUESTIONS.map((q) => q.id)).size).toBe(RACER_QUESTIONS.length);
    expect(RACER_QUESTIONS.length).toBeGreaterThanOrEqual(TOTAL_CHECKPOINTS + 3);
  });
});
