// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';

const { speakMock } = vi.hoisted(() => ({ speakMock: vi.fn() }));
vi.mock('@/lib/utils/speech/speaker', () => ({ speakHebrew: speakMock }));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResultRef: { current: vi.fn() } }),
}));

import { useSpotGame } from '@/app/games/spot-the-difference/useSpotGame';
import { SCENES, DIFF_POINTS } from '@/app/games/spot-the-difference/data';

const NO_DIFF_LINE = 'לֹא הֶבְדֵּל כָּאן!';
const scene = SCENES[0]!;
const diffIdx = scene.diffs.map(d => d.index);
const plainIdx = scene.items.findIndex((_, i) => !diffIdx.includes(i));

function start() {
  const hook = renderHook(() => useSpotGame());
  act(() => hook.result.current.startScene(0));
  speakMock.mockClear();
  return hook.result;
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('spot-the-difference taps', () => {
  it('tapping a difference that was already found is not a wrong tap', () => {
    const result = start();
    act(() => result.current.handleTap(diffIdx[0]!));
    speakMock.mockClear();

    act(() => result.current.handleTap(diffIdx[0]!));

    expect(result.current.wrongIdx).toBeNull();
    expect(result.current.shakePanel).toBe(false);
    expect(speakMock).not.toHaveBeenCalledWith(NO_DIFF_LINE, expect.anything());
    expect(result.current.score).toBe(DIFF_POINTS);
  });

  it('ignores taps in the pause after the last difference is found', () => {
    const result = start();
    diffIdx.forEach(i => act(() => result.current.handleTap(i)));
    speakMock.mockClear();

    act(() => result.current.handleTap(plainIdx));

    expect(result.current.wrongIdx).toBeNull();
    expect(speakMock).not.toHaveBeenCalledWith(NO_DIFF_LINE, expect.anything());
    act(() => { vi.advanceTimersByTime(600); });
    expect(result.current.phase).toBe('result');
  });

  it('a tap on a spot with no difference is still a wrong tap', () => {
    const result = start();
    act(() => result.current.handleTap(plainIdx));
    expect(result.current.wrongIdx).toBe(plainIdx);
    expect(speakMock).toHaveBeenCalledWith(NO_DIFF_LINE, expect.anything());
  });
});
