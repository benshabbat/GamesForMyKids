// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render } from '@testing-library/react';

const { loop, speakMock } = vi.hoisted(() => ({
  loop: { tick: null as null | ((ctx: CanvasRenderingContext2D, dt: number) => void) },
  speakMock: vi.fn(),
}));

vi.mock('@/hooks/canvas/useCanvasLoop', async () => {
  const { useRef } = await import('react');
  return {
    useCanvasLoop: (tick: (ctx: CanvasRenderingContext2D, dt: number) => void) => {
      loop.tick = tick;
      return useRef<HTMLCanvasElement>(null);
    },
  };
});
vi.mock('@/app/games/number-merge/numberMergeRenderer', () => ({ renderFrame: vi.fn() }));
vi.mock('@/lib/utils/speech/speaker', () => ({ speakHebrew: speakMock }));

import MergeCanvas from '@/app/games/number-merge/components/MergeCanvas';
import { useNumberMergeStore, RADIUS_FOR_VALUE, type Ball } from '@/app/games/number-merge/numberMergeStore';

const ctx = {} as CanvasRenderingContext2D;
const runTicks = (n: number) => act(() => { for (let i = 0; i < n; i++) loop.tick!(ctx, 1000 / 60); });

const ball = (id: number, x: number): Ball => ({
  id, x, y: 300, vx: 0, vy: 0, value: 2, radius: RADIUS_FOR_VALUE(2), merging: false, merged: false, age: 500,
});

beforeEach(() => {
  useNumberMergeStore.getState().startGame('hard');
  speakMock.mockClear();
});
afterEach(() => cleanup());

describe('number-merge: dropping a ball right after a merge', () => {
  it('scores the merge once — the drop does not bring back the two balls that merged', () => {
    const { container } = render(<MergeCanvas />);
    // Two touching 2s, set the way a drop puts balls on the board (store → canvas).
    act(() => useNumberMergeStore.getState().setBalls([ball(1, 120), ball(2, 120 + RADIUS_FOR_VALUE(2))]));

    runTicks(1); // they merge into a 4; the store's copy is only synced every 10 ticks
    expect(useNumberMergeStore.getState().score).toBe(40);
    expect(speakMock).toHaveBeenCalledTimes(1);

    // The next ball is drawn at random; a 4 would merge with the new 4 and score for real.
    act(() => useNumberMergeStore.setState({ nextValue: 2 }));
    act(() => { fireEvent.pointerDown(container.querySelector('canvas')!, { clientX: 0, clientY: 0 }); });
    runTicks(30);

    expect(useNumberMergeStore.getState().score).toBe(40);
    expect(speakMock).toHaveBeenCalledTimes(1);
    expect(useNumberMergeStore.getState().balls.map(b => b.value).sort()).toContain(4);
  });
});
