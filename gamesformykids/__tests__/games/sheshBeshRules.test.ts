import { describe, expect, it } from 'vitest';
import { computeValidMoves, makeInitialPoints } from '@/app/games/shesh-besh/gameLogic';
import type { PointState } from '@/app/games/shesh-besh/types';

function emptyPoints(): PointState[] {
  return Array.from({ length: 26 }, () => ({ player: 0, computer: 0 }));
}

describe('bearing off', () => {
  it('lists the smallest sufficient die first when two dice could bear the checker off', () => {
    const pts = emptyPoints();
    pts[2]!.player = 1;
    pts[1]!.player = 1;
    // Dice rolled 5 then 3: both clear point 2 (nothing higher), but 3 is the smallest that does
    const moves = computeValidMoves(pts, 0, 0, [5, 3], 'player').filter(m => m.from === 2 && m.to === 0);
    expect(moves.map(m => m.die)).toEqual([3, 5]);
    expect(moves.find(m => m.to === 0)!.die).toBe(3);
  });

  it('does not allow a larger die while a checker sits on a higher point', () => {
    const pts = emptyPoints();
    pts[6]!.player = 1;
    pts[2]!.player = 1;
    const moves = computeValidMoves(pts, 0, 0, [5], 'player').filter(m => m.to === 0);
    expect(moves).toEqual([]);
  });

  it('computer: same smallest-die-first ordering', () => {
    const pts = emptyPoints();
    pts[24]!.computer = 2;
    const moves = computeValidMoves(pts, 0, 0, [6, 4], 'computer').filter(m => m.from === 24 && m.to === 25);
    expect(moves.map(m => m.die)).toEqual([4, 6]);
  });
});

describe('opening position', () => {
  it('gives the player 15 checkers', () => {
    const pts = makeInitialPoints();
    expect(pts.reduce((n, p) => n + p.player, 0)).toBe(15);
    expect(pts.reduce((n, p) => n + p.computer, 0)).toBe(15);
  });
});
