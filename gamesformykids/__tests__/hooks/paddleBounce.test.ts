import { describe, it, expect } from 'vitest';
import { paddleBounceVelocity } from '@/hooks/canvas';

describe('paddleBounceVelocity', () => {
  it('keeps the requested speed for any hit position, so edge hits cannot speed the ball up', () => {
    for (const rel of [-0.5, -0.3, -0.05, 0, 0.05, 0.3, 0.5]) {
      const { vx, vy } = paddleBounceVelocity(rel, 6, -1);
      expect(Math.hypot(vx, vy)).toBeCloseTo(6, 6);
    }
  });

  it('sends the ball up for direction -1 and down for direction 1', () => {
    expect(paddleBounceVelocity(0.2, 5, -1).vy).toBeLessThan(0);
    expect(paddleBounceVelocity(0.2, 5, 1).vy).toBeGreaterThan(0);
  });

  it('deflects towards the side that was hit, at most ~60 degrees from vertical', () => {
    const right = paddleBounceVelocity(0.5, 6, -1);
    const left = paddleBounceVelocity(-0.5, 6, -1);
    expect(right.vx).toBeGreaterThan(0);
    expect(left.vx).toBeLessThan(0);
    expect(Math.atan2(Math.abs(right.vx), Math.abs(right.vy)) * 180 / Math.PI).toBeCloseTo(60, 3);
  });

  it('never returns a purely vertical ball on a dead-centre hit', () => {
    expect(Math.abs(paddleBounceVelocity(0, 6, -1).vx)).toBeGreaterThanOrEqual(0.8);
  });

  it('clamps out-of-range hit positions', () => {
    const { vx, vy } = paddleBounceVelocity(2, 6, -1);
    expect(Math.hypot(vx, vy)).toBeCloseTo(6, 6);
    expect(Math.atan2(Math.abs(vx), Math.abs(vy)) * 180 / Math.PI).toBeCloseTo(60, 3);
  });
});
