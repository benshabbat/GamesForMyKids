import { describe, it, expect, vi, afterEach } from 'vitest';
import { getRandomPosition, getBlockFootprint } from '@/app/games/building/utils';

describe('building: new blocks land inside the building area', () => {
  afterEach(() => vi.restoreAllMocks());

  it('keeps the whole block inside a phone-sized area (≈290×384)', () => {
    const footprint = getBlockFootprint({ shape: 'rectangle', scale: 1.2, size: 1.5 });
    for (const r of [0, 0.5, 0.999]) {
      vi.spyOn(Math, 'random').mockReturnValue(r);
      const { x, y } = getRandomPosition(290, 384, footprint.width, footprint.height);
      expect(x).toBeGreaterThanOrEqual(0);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(x + footprint.width).toBeLessThanOrEqual(290);
      expect(y + footprint.height).toBeLessThanOrEqual(384);
    }
  });

  it('never goes negative when the block is wider than the area', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
    const { x, y } = getRandomPosition(50, 50, 200, 200);
    expect(x).toBe(10);
    expect(y).toBe(10);
  });

  it('measures rectangles as wide-and-short and other shapes as square', () => {
    const rect = getBlockFootprint({ shape: 'rectangle', scale: 1, size: 1 });
    const square = getBlockFootprint({ shape: 'square', scale: 1, size: 1 });
    expect(rect.width).toBeGreaterThan(rect.height);
    expect(square.width).toBe(square.height);
  });
});
