// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook } from '@testing-library/react';

vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResult: vi.fn(), saveGameResultRef: { current: vi.fn() } }),
}));
vi.mock('@/lib/utils/speech/speaker', () => ({
  speakHebrew: vi.fn(async () => true), cancelSpeech: vi.fn(), isSpeechEnabled: () => true, initSpeechAndAudio: vi.fn(),
}));

import { useSpotGame } from '@/app/games/spot-the-difference/useSpotGame';
import { useFindInScene } from '@/app/games/find-in-scene/useFindInScene';
import { useNumberBubblesGame } from '@/app/games/number-bubbles/useNumberBubblesGame';
import { useNumberBubblesStore } from '@/app/games/number-bubbles/numberBubblesStore';
import { useMarketGame } from '@/app/games/market-game/useMarketGame';
import { useMarketStore } from '@/app/games/market-game/marketStore';
import { useCharityCoinGame } from '@/app/games/tzedakah/useCharityCoinGame';

let hidden = false;

/** The clock of each game, after it was started. */
const GAMES = {
  'spot-the-difference': () => {
    const { result } = renderHook(() => useSpotGame());
    act(() => result.current.startGame());
    return () => result.current.timeLeft;
  },
  'number-bubbles': () => {
    renderHook(() => useNumberBubblesGame());
    act(() => { useNumberBubblesStore.getState().startGame(); });
    return () => useNumberBubblesStore.getState().elapsed;
  },
  'find-in-scene': () => {
    const { result } = renderHook(() => useFindInScene());
    act(() => result.current.handleStart(result.current.scenes[0]!.id));
    return () => result.current.timeLeft;
  },
  'market-game': () => {
    renderHook(() => useMarketGame());
    act(() => useMarketStore.getState().startGame('easy'));
    return () => useMarketStore.getState().customer!.timeLeft;
  },
  tzedakah: () => {
    const { result } = renderHook(() => useCharityCoinGame());
    act(() => result.current.startGame());
    return () => result.current.gameTime;
  },
} as const;

beforeEach(() => {
  vi.useFakeTimers();
  hidden = false;
  vi.spyOn(document, 'hidden', 'get').mockImplementation(() => hidden);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('game clocks in a hidden tab', () => {
  it.each(Object.keys(GAMES) as (keyof typeof GAMES)[])('%s waits for the child to come back', (game) => {
    const clock = GAMES[game]();
    const atStart = clock();
    act(() => { vi.advanceTimersByTime(3000); });
    const before = clock();
    expect(before).not.toBe(atStart);

    hidden = true;
    act(() => { vi.advanceTimersByTime(20_000); });
    expect(clock()).toBe(before);

    hidden = false;
    act(() => { vi.advanceTimersByTime(2000); });
    expect(Math.abs(clock() - before)).toBeGreaterThan(0);
    expect(Math.abs(clock() - before)).toBeLessThan(4);
  });
});
