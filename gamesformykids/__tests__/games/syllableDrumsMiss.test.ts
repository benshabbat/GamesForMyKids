import { describe, expect, it } from 'vitest';
import { GOOD_WINDOW, isBeatMissed } from '@/app/games/syllable-drums/drumsConstants';

describe('syllable-drums: when a beat counts as missed', () => {
  it('a late tap anywhere inside the "good" window can still score', () => {
    // The old rule (circle 40px below the line) gave up 150-240ms after the beat, depending on the
    // screen height, so a tap 300ms late was scored a miss and answered with "too early".
    expect(isBeatMissed(1000 + 300, 1000)).toBe(false);
    expect(isBeatMissed(1000 + GOOD_WINDOW, 1000)).toBe(false);
  });

  it('is missed once the good window has passed', () => {
    expect(isBeatMissed(1000 + GOOD_WINDOW + 1, 1000)).toBe(true);
  });
});
