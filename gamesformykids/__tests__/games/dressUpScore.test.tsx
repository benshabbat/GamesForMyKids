// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook } from '@testing-library/react';

vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResultRef: { current: vi.fn() } }),
}));
vi.mock('@/lib/utils/speech/speaker', () => ({ speakHebrew: vi.fn(), cancelSpeech: vi.fn(), speak: vi.fn() }));

import { useDressUpGame } from '@/app/games/dress-up/useDressUpGame';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('dress-up score', () => {
  it('counts an item found on the first try, not one found after a wrong tap', () => {
    const { result } = renderHook(() => useDressUpGame());
    act(() => result.current.startGame());

    // Question 1: a wrong tap first, then the right item — dressed, but no point.
    const first = result.current.current!;
    const wrong = result.current.choices.find((c) => c.name !== first.name)!;
    act(() => result.current.selectAnswer(wrong));
    expect(result.current.wrongFlash).toBe(true);
    act(() => { vi.advanceTimersByTime(1000); });
    act(() => result.current.selectAnswer(first));
    expect(result.current.dressed[first.zone]).toBe(first);
    expect(useQuizGameStore.getState().score).toBe(0);

    // Question 2: right on the first try — a point.
    act(() => { vi.advanceTimersByTime(1500); });
    const second = result.current.current!;
    expect(second).not.toBe(first);
    act(() => result.current.selectAnswer(second));
    expect(useQuizGameStore.getState().score).toBe(1);
  });
});
