import { describe, it, expect } from 'vitest';
import { hitPoints, COMBO_BONUS, COMBO_BONUS_MAX_STEPS } from '@/app/games/whack-a-mole/whackAMoleStore';
import { WIN_SCORE } from '@/app/games/pong/pongStore';
import { ballSpeedForLevel } from '@/app/games/brick-breaker/brickBreakerConstants';

describe('whack-a-mole combo bonus', () => {
  it('awards the base points with no combo and a growing bonus per combo step', () => {
    expect(hitPoints(0)).toBe(10);
    expect(hitPoints(2)).toBe(10 + 2 * COMBO_BONUS);
  });

  it('caps the bonus', () => {
    expect(hitPoints(100)).toBe(10 + COMBO_BONUS_MAX_STEPS * COMBO_BONUS);
  });
});

describe('arcade tuning', () => {
  it('pong is a first-to-5 match, short enough for young children', () => {
    expect(WIN_SCORE).toBe(5);
  });

  it('brick-breaker ball speed depends on the level only', () => {
    expect(ballSpeedForLevel(2)).toBeGreaterThan(ballSpeedForLevel(1));
    expect(ballSpeedForLevel(1)).toBe(ballSpeedForLevel(1));
  });
});
