import { describe, expect, it } from 'vitest';
import { generateQuestion, LEVELS, MIXED_LEVEL } from '@/app/games/multiplication/data/tables';

const RUNS = 200;

describe('multiplication answer choices', () => {
  it('always offers four different positive numbers, one of them the answer', () => {
    for (const level of LEVELS) {
      for (let i = 0; i < RUNS; i++) {
        const q = generateQuestion(level);
        expect(q.answer).toBe(q.a * q.b);
        expect(q.choices).toHaveLength(4);
        expect(new Set(q.choices).size).toBe(4);
        expect(q.choices).toContain(q.answer);
        for (const c of q.choices) expect(c).toBeGreaterThan(0);
      }
    }
  });

  it('does not give the answer away as the only number in the table being practised', () => {
    // With answer ± a few as the only distractors, in the ×10 table the right answer was always
    // the only choice ending in 0 (and in ×5 nearly always the only one ending in 0 or 5).
    for (const table of LEVELS.filter((lv) => lv !== MIXED_LEVEL && lv > 1)) {
      for (let i = 0; i < RUNS; i++) {
        const q = generateQuestion(table);
        const inTable = q.choices.filter((c) => c % table === 0);
        expect(inTable.length).toBeGreaterThanOrEqual(3);
      }
    }
  });
});
