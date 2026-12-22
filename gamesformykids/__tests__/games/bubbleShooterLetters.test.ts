import { describe, expect, it } from 'vitest';
import { mkGrid, shooterLetter } from '@/app/games/letter-bubble-shooter/bubbleShooterGrid';
import { LETTERS } from '@/app/games/letter-bubble-shooter/bubbleShooterConstants';

describe('letter-bubble-shooter: letters offered to the shooter', () => {
  it('only offers letters still on the board, so every shot can make a match', () => {
    const grid = mkGrid().map(row => row.map(() => null as string | null));
    grid[0]![3] = LETTERS[1]!;
    grid[1]![2] = LETTERS[4]!;
    for (let i = 0; i < 200; i++) expect([LETTERS[1], LETTERS[4]]).toContain(shooterLetter(grid));
  });

  it('offers any of the letters once the board is empty', () => {
    const empty = mkGrid().map(row => row.map(() => null as string | null));
    expect(LETTERS).toContain(shooterLetter(empty));
  });
});
