// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import type React from 'react';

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
vi.mock('@/hooks/canvas/useCanvasResize', () => ({ useCanvasResize: () => {} }));
vi.mock('@/lib/utils/speech/speaker', () => ({ speakHebrew: speakMock }));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResultRef: { current: vi.fn() } }),
}));

import { useLetterSlicerGame } from '@/app/games/letter-slicer/useLetterSlicerGame';

const W = 800, H = 600;

/** A 2D context that does nothing but remember where each word was drawn in the last tick. */
function fakeCtx(drawn: Map<string, { x: number; y: number }[]>) {
  const canvas = { width: W, height: H };
  return new Proxy({}, {
    get: (_t, key) => {
      if (key === 'canvas') return canvas;
      if (key === 'fillText') return (text: string, x: number, y: number) => {
        drawn.set(text, [...(drawn.get(text) ?? []), { x, y }]);
      };
      if (key === 'createLinearGradient') return () => ({ addColorStop: () => {} });
      return () => {};
    },
    set: () => true,
  }) as unknown as CanvasRenderingContext2D;
}

const tap = (handle: (e: React.PointerEvent<HTMLElement>) => void, p: { x: number; y: number }) =>
  act(() => handle({ clientX: p.x, clientY: p.y } as React.PointerEvent<HTMLElement>));

beforeEach(() => { vi.useFakeTimers(); speakMock.mockClear(); });
afterEach(() => vi.useRealTimers());

type Point = { x: number; y: number };

/** Starts a game and runs it until a target and a separate, non-target bubble are both on screen. */
function startWithBubbles() {
  const hook = renderHook(() => useLetterSlicerGame());
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: W, height: H } as DOMRect);
  hook.result.current.canvasRef.current = canvas;
  act(() => hook.result.current.startGame('medium'));

  let wrong: Point | undefined;
  let right: Point | undefined;
  for (let i = 0; i < 2000 && !(wrong && right); i++) {
    const drawn = new Map<string, Point[]>();
    act(() => loop.tick!(fakeCtx(drawn), 1000 / 60));
    const target = hook.result.current.target;
    const all = [...drawn.entries()].flatMap(([w, ps]) => ps.map(p => ({ w, ...p })));
    const isolated = (p: Point) => all.filter(q => Math.hypot(q.x - p.x, q.y - p.y) < 110).length === 1;
    wrong = all.find(p => p.w !== target && p.x > 0 && p.x < W && isolated(p));
    right = all.find(p => p.w === target && p.x > 0 && p.x < W && isolated(p));
  }
  expect(wrong && right).toBeTruthy();
  return { result: hook.result, wrong: wrong!, right: right! };
}

const endLines = () => speakMock.mock.calls.filter(([text]) => String(text).includes('קִבַּלְתָּ'));

describe('letter-slicer: after the last heart', () => {
  it('ignores further taps and ends the game once', () => {
    const { result, wrong, right } = startWithBubbles();

    for (let i = 0; i < 3; i++) tap(result.current.handlePointer, wrong);
    expect(result.current.hearts).toBe(0);

    tap(result.current.handlePointer, wrong); // used to go to -1 hearts and end the game again
    tap(result.current.handlePointer, right); // used to still score +10
    expect(result.current.hearts).toBe(0);
    expect(result.current.score).toBe(0);
    expect(result.current.phase).toBe('playing'); // the short pause before the result screen

    act(() => { vi.advanceTimersByTime(2000); });
    expect(result.current.phase).toBe('result');
    expect(endLines()).toHaveLength(1);
  });

  it('going back to the menu during that pause does not end the game later', () => {
    const { result, wrong } = startWithBubbles();
    for (let i = 0; i < 3; i++) tap(result.current.handlePointer, wrong);

    act(() => result.current.backToMenu());
    act(() => { vi.advanceTimersByTime(2000); });

    expect(result.current.phase).toBe('menu');
    expect(endLines()).toHaveLength(0);
  });
});
