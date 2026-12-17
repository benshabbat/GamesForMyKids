// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useBubbleGame } from '@/app/games/bubbles/hooks/useBubbleGame';
import { useBubblesStore } from '@/app/games/bubbles/bubblesStore';

vi.mock('@/lib/utils/audio/playTone', () => ({ playTone: vi.fn() }));

function setup() {
  const hook = renderHook(() => useBubbleGame());
  hook.result.current.gameContainerRef.current = document.createElement('div');
  return hook;
}

describe('bubbles round lifecycle', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useBubblesStore.getState().resetGame();
  });
  afterEach(() => vi.useRealTimers());

  it('the first bubble appears shortly after the round starts', () => {
    const { result } = setup();
    act(() => result.current.startGame());
    act(() => { vi.advanceTimersByTime(250); });
    expect(useBubblesStore.getState().bubbles).toHaveLength(1);
  });

  it('stopping right after starting adds no bubble later', () => {
    const { result } = setup();
    act(() => result.current.startGame());
    act(() => { vi.advanceTimersByTime(100); });
    act(() => result.current.stopGame());
    act(() => { vi.advanceTimersByTime(5000); });
    expect(useBubblesStore.getState().bubbles).toHaveLength(0);
  });

  it('leaving the page ends the round', () => {
    const { result, unmount } = setup();
    act(() => result.current.startGame());
    unmount();
    expect(useBubblesStore.getState().isPlaying).toBe(false);
  });
});
