// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/react';
import DotToDotBoard from '@/app/games/dot-to-dot/components/DotToDotBoard';
import type { DotToDotPicture } from '@/app/games/dot-to-dot/types';

const picture = {
  id: 'test', title: 'בדיקה', emoji: '⭐', viewBox: '0 0 300 300', closed: true,
  points: [{ x: 50, y: 50 }, { x: 250, y: 50 }, { x: 150, y: 250 }],
} as unknown as DotToDotPicture;

describe('dot-to-dot tap target', () => {
  afterEach(cleanup);

  it('a larger invisible circle around the next dot also counts as tapping it', () => {
    const onDotClick = vi.fn();
    const { getByTestId } = render(<DotToDotBoard picture={picture} connected={1} onDotClick={onDotClick} />);
    const hit = getByTestId('next-dot-hit');
    expect(hit.getAttribute('cx')).toBe('250');
    fireEvent.click(hit);
    expect(onDotClick).toHaveBeenCalledWith(1);
  });

  it('there is no tap target once the picture is complete', () => {
    const { queryByTestId } = render(<DotToDotBoard picture={picture} connected={3} onDotClick={vi.fn()} />);
    expect(queryByTestId('next-dot-hit')).toBeNull();
  });
});
