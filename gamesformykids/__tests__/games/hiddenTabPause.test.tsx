// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook } from '@testing-library/react';

vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResult: vi.fn(), saveGameResultRef: { current: vi.fn() } }),
}));

import { useTetrisGame } from '@/app/games/tetris/hooks/useTetrisGame';
import { useTetrisStore } from '@/app/games/tetris/store/tetrisStore';
import { useSnakeGame } from '@/app/games/snake/useSnakeGame';
import { useSnakeStore } from '@/app/games/snake/stores/useSnakeStore';

let hidden = false;

/** Switches the tab away (or back) the way the browser does: flip document.hidden, fire the event. */
function setTabHidden(value: boolean) {
  hidden = value;
  document.dispatchEvent(new Event('visibilitychange'));
}

beforeEach(() => {
  vi.useFakeTimers();
  hidden = false;
  vi.spyOn(document, 'hidden', 'get').mockImplementation(() => hidden);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('tetris in a hidden tab', () => {
  it('pauses instead of letting the pieces keep falling', () => {
    renderHook(() => useTetrisGame());
    act(() => useTetrisStore.getState().startNewGame());

    act(() => setTabHidden(true));
    expect(useTetrisStore.getState().phase).toBe('paused');

    // Coming back does not resume by itself; the child presses play.
    act(() => setTabHidden(false));
    expect(useTetrisStore.getState().phase).toBe('paused');
  });

  it('leaves a paused or finished game alone', () => {
    renderHook(() => useTetrisGame());
    act(() => useTetrisStore.getState().startNewGame());
    act(() => useTetrisStore.getState().togglePause());
    act(() => setTabHidden(true));
    expect(useTetrisStore.getState().phase).toBe('paused');
  });
});

describe('snake in a hidden tab', () => {
  it('stops where it is instead of crawling into a wall, and moves on with the next direction', () => {
    const { result } = renderHook(() => useSnakeGame());
    act(() => result.current.startGame());
    act(() => result.current.controlDir('U')); // first direction starts the snake

    act(() => { vi.advanceTimersByTime(400); });
    act(() => setTabHidden(true));
    // Long enough to hit any wall of the 20×20 board at the slowest speed.
    act(() => { vi.advanceTimersByTime(60_000); });
    expect(useSnakeStore.getState().phase).toBe('playing');

    act(() => setTabHidden(false));
    act(() => result.current.controlDir('L'));
    act(() => { vi.advanceTimersByTime(60_000); });
    // Moving again: with nobody steering it reaches the wall.
    expect(useSnakeStore.getState().phase).toBe('dead');
  });
});
