// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useIsraelMap } from '@/app/games/israel-map/useIsraelMap';
import { useMapStore } from '@/app/games/israel-map/mapStore';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';

vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => ({ speakHebrew: vi.fn(async () => true) }));

describe('useIsraelMap tapping', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useMapStore.getState().resetGame();
  });
  afterEach(() => vi.useRealTimers());

  it('wrong taps do not advance the game; the same location is asked again', () => {
    const { result } = renderHook(() => useIsraelMap());
    act(() => result.current.startGame(1));
    const target = result.current.current!;

    for (let i = 0; i < 3; i++) {
      act(() => result.current.handleTap(-100, -100)); // far away from every location
      expect(result.current.lastResult).toBe('wrong');
      act(() => { vi.advanceTimersByTime(1300); });
      expect(result.current.lastResult).toBeNull();
    }

    expect(result.current.total).toBe(0);
    expect(result.current.current).toBe(target);
  });

  it('a correct tap after misses completes the location without scoring, then moves on', async () => {
    const { result } = renderHook(() => useIsraelMap());
    act(() => result.current.startGame(1));
    const target = result.current.current!;

    act(() => result.current.handleTap(-100, -100));
    act(() => { vi.advanceTimersByTime(1300); });
    act(() => result.current.handleTap(target.x, target.y));
    expect(result.current.total).toBe(1);
    expect(result.current.score).toBe(0);

    // It moves on once the fact has been spoken and 2.5s have passed.
    await act(async () => { await vi.advanceTimersByTimeAsync(2600); });
    expect(result.current.current).not.toBe(target);
    expect(result.current.phase).toBe('playing');
  });

  it('waits for a long fact to be read to the end before asking the next place', async () => {
    let finishFact: (done: boolean) => void = () => {};
    vi.mocked(speakHebrew).mockImplementation(async (text: string) =>
      text.startsWith('נָכוֹן') ? new Promise<boolean>((resolve) => { finishFact = resolve; }) : true);
    const { result } = renderHook(() => useIsraelMap());
    act(() => result.current.startGame(2));
    const target = result.current.current!;

    act(() => result.current.handleTap(target.x, target.y));
    await act(async () => { await vi.advanceTimersByTimeAsync(4000); });
    expect(result.current.current).toBe(target);

    await act(async () => { finishFact(true); });
    expect(result.current.current).not.toBe(target);
    vi.mocked(speakHebrew).mockImplementation(async () => true);
  });

  it('leaving to the menu during the success pause does not jump to the result screen', async () => {
    const { result } = renderHook(() => useIsraelMap());
    act(() => result.current.startGame(1));
    const target = result.current.current!;

    act(() => result.current.handleTap(target.x, target.y));
    act(() => result.current.resetGame());
    await act(async () => { await vi.advanceTimersByTimeAsync(3000); });

    expect(result.current.phase).toBe('menu');
  });
});
