// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook } from '@testing-library/react';

const { saveSpy, speakSpy } = vi.hoisted(() => ({ saveSpy: vi.fn(), speakSpy: vi.fn() }));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResult: saveSpy, saveGameResultRef: { current: saveSpy } }),
}));
vi.mock('@/lib/utils/speech/speaker', () => ({ speakHebrew: speakSpy, cancelSpeech: vi.fn(), speak: vi.fn() }));
vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => ({ speakHebrew: speakSpy, speak: vi.fn() }));

import { useTimer } from '@/app/games/timer/useTimer';
import { useTetrisGame } from '@/app/games/tetris/hooks/useTetrisGame';
import { useTetrisStore } from '@/app/games/tetris/store/tetrisStore';
import { useMultiplicationGame } from '@/app/games/multiplication/useMultiplicationGame';
import { useMultiplicationGameStore } from '@/app/games/multiplication/multiplicationGameStore';
import { QUESTIONS_PER_LEVEL } from '@/app/games/multiplication/data/tables';
import { useRobotCoder } from '@/app/games/robot-coder/useRobotCoder';
import { useRobotCoderStore } from '@/app/games/robot-coder/robotCoderStore';

beforeEach(() => {
  vi.useFakeTimers();
  saveSpy.mockClear();
  speakSpy.mockClear();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('timer', () => {
  it('counts down against the clock, so a throttled background tab does not make it run long', () => {
    const { result } = renderHook(() => useTimer());
    act(() => result.current.selectPreset(60));
    act(() => result.current.start());

    act(() => { vi.advanceTimersByTime(5_000); });
    expect(result.current.remaining).toBe(55);

    // The phone is locked for 20 s and no interval runs; the clock keeps going.
    vi.setSystemTime(Date.now() + 20_000);
    act(() => { vi.advanceTimersByTime(250); });
    expect(result.current.remaining).toBe(35);
  });

  it('keeps the exact time left across a pause', () => {
    const { result } = renderHook(() => useTimer());
    act(() => result.current.selectPreset(30));
    act(() => result.current.start());
    act(() => { vi.advanceTimersByTime(10_000); });
    act(() => result.current.pause());

    act(() => { vi.advanceTimersByTime(60_000); }); // paused: nothing moves
    expect(result.current.remaining).toBe(20);

    act(() => result.current.start());
    act(() => { vi.advanceTimersByTime(20_000); });
    expect(result.current.remaining).toBe(0);
    expect(result.current.done).toBe(true);
    expect(result.current.running).toBe(false);
    expect(speakSpy).toHaveBeenCalledTimes(1);
  });

  it('reset goes back to the chosen time', () => {
    const { result } = renderHook(() => useTimer());
    act(() => result.current.selectPreset(120));
    act(() => result.current.start());
    act(() => { vi.advanceTimersByTime(3_000); });
    act(() => result.current.reset());
    expect(result.current.remaining).toBe(120);
    expect(result.current.running).toBe(false);
  });
});

describe('tetris result saving', () => {
  it('does not save an old game over again when the page opens on it', () => {
    useTetrisStore.setState({ phase: 'gameover', score: 500 });
    renderHook(() => useTetrisGame());
    expect(saveSpy).not.toHaveBeenCalled();
  });

  it('saves a finished game once', () => {
    useTetrisStore.setState({ phase: 'menu' });
    renderHook(() => useTetrisGame());
    act(() => { vi.advanceTimersByTime(600); }); // the hook's initial "loaded" delay
    act(() => useTetrisStore.getState().startNewGame());
    act(() => { vi.advanceTimersByTime(3_000); });
    act(() => useTetrisStore.setState({ phase: 'gameover', score: 300 }));

    expect(saveSpy).toHaveBeenCalledTimes(1);
    const saved = saveSpy.mock.calls[0]![0];
    expect(saved.score).toBe(300);
    expect(saved.durationSeconds).toBeLessThan(60);
  });
});

describe('multiplication result saving', () => {
  it('saves the score once when a table is finished', () => {
    const { result } = renderHook(() => useMultiplicationGame());
    act(() => result.current.startGame(7));
    for (let i = 0; i < QUESTIONS_PER_LEVEL; i++) {
      act(() => useMultiplicationGameStore.getState().selectAnswer(useMultiplicationGameStore.getState().question!.answer));
      act(() => useMultiplicationGameStore.getState().advance());
    }
    expect(useMultiplicationGameStore.getState().phase).toBe('result');
    expect(saveSpy).toHaveBeenCalledTimes(1);
    expect(saveSpy.mock.calls[0]![0]).toMatchObject({ level: 7, score: useMultiplicationGameStore.getState().score });
  });
});

describe('robot-coder result saving', () => {
  it('saves a solved level once, and not a failed run', () => {
    useRobotCoderStore.getState().resetGame();
    renderHook(() => useRobotCoder());

    act(() => useRobotCoderStore.getState().startGame());
    act(() => useRobotCoderStore.getState().addCommand('→'));
    act(() => useRobotCoderStore.getState().run());
    act(() => { vi.advanceTimersByTime(1_000); });
    expect(useRobotCoderStore.getState().phase).toBe('fail'); // level 1 needs → →
    expect(saveSpy).not.toHaveBeenCalled();

    act(() => useRobotCoderStore.getState().resetLevel());
    act(() => useRobotCoderStore.getState().addCommand('→'));
    act(() => useRobotCoderStore.getState().run());
    // One animation step per 450ms; each step's timer is set after the previous one renders.
    for (let step = 0; step < 2; step++) act(() => { vi.advanceTimersByTime(450); });
    expect(useRobotCoderStore.getState().phase).toBe('success');
    expect(saveSpy).toHaveBeenCalledTimes(1);
    expect(saveSpy.mock.calls[0]![0]).toMatchObject({ score: 100, level: 1 });
    // The spoken word has nikud.
    expect(speakSpy).toHaveBeenCalledWith(expect.stringContaining('אָב'));
  });
});
