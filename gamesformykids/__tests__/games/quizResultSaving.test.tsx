// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, renderHook } from '@testing-library/react';

const save = vi.fn();
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResult: save, saveGameResultRef: { current: save } }),
}));
vi.mock('next/navigation', () => ({ useRouter: () => ({ back: vi.fn(), push: vi.fn() }) }));

// WordChainGame only adds saving on top of the shared hook — drive the hook's phase directly.
const chainState = {
  phase: 'menu' as 'menu' | 'playing' | 'result',
  chain: [] as string[], currentWord: '', lastLetter: '', choices: [] as string[],
  score: 0, mistake: null, startGame: vi.fn(), selectAnswer: vi.fn(), restart: vi.fn(),
};
vi.mock('@/lib/quiz/useWordChainGame', () => ({ useWordChainGame: () => chainState }));

import WordChainGame from '@/app/games/word-chain/WordChainGame';
import { useHolidaysGame } from '@/app/games/holidays/useHolidaysGame';
import { HOLIDAYS } from '@/app/games/holidays/data/holidays';

beforeEach(() => {
  save.mockClear();
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {},
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('word-chain saves its result', () => {
  it('saves the chain length shown on the result screen, once', () => {
    const { rerender } = render(<WordChainGame />);
    Object.assign(chainState, { phase: 'playing', score: 4 });
    rerender(<WordChainGame />);
    Object.assign(chainState, { phase: 'result' });
    rerender(<WordChainGame />);
    rerender(<WordChainGame />);

    expect(save).toHaveBeenCalledTimes(1);
    expect(save.mock.calls[0]![0]).toMatchObject({ score: 4, level: 1 });
  });
});

describe('holidays saves its result', () => {
  it('saves the total shown on the summary when the last holiday is done', () => {
    const { result } = renderHook(() => useHolidaysGame());
    act(() => result.current.startHoliday(0));
    for (let h = 0; h < HOLIDAYS.length; h++) {
      for (let q = 0; q < result.current.totalQuestions; q++) {
        act(() => result.current.selectAnswer(result.current.currentQuestion!.correctIndex));
        act(() => result.current.next());
      }
      expect(result.current.phase).toBe('result');
      act(() => result.current.nextHoliday());
    }

    expect(result.current.phase).toBe('complete');
    expect(save).toHaveBeenCalledTimes(1);
    expect(save.mock.calls[0]![0]).toMatchObject({ score: result.current.maxScore, level: 1 });
  });
});
