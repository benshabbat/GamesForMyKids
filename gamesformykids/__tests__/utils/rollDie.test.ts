import { describe, expect, it } from 'vitest';
import { rollDie } from '@/lib/utils/game/rollDie';

describe('rollDie', () => {
  it('maps the rng range onto 1..6', () => {
    expect(rollDie(() => 0)).toBe(1);
    expect(rollDie(() => 0.5)).toBe(4);
    expect(rollDie(() => 0.999999)).toBe(6);
  });

  it('only ever returns faces 1 to 6', () => {
    for (let i = 0; i < 200; i++) {
      const v = rollDie();
      expect(v).toBeGreaterThanOrEqual(1);
      expect(v).toBeLessThanOrEqual(6);
    }
  });
});
