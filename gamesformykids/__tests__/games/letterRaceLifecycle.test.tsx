// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render } from '@testing-library/react';

vi.mock('next/navigation', () => ({ useRouter: () => ({ back: vi.fn(), push: vi.fn() }) }));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResult: vi.fn(), saveGameResultRef: { current: vi.fn() } }),
}));
vi.mock('@/app/games/letter-race/components/LetterRaceResultScreen', () => ({ default: () => null }));
vi.mock('@/app/games/letter-race/components/LetterRaceMenuScreen', () => ({ default: () => null }));

import LetterRaceGame from '@/app/games/letter-race/LetterRaceGame';
import { useLetterRaceStore, DIFFICULTY_TIME } from '@/app/games/letter-race/letterRaceStore';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';

const store = useLetterRaceStore;
const INITIAL = store.getState();

beforeEach(() => {
  vi.useFakeTimers();
  store.setState(INITIAL, true);
});

afterEach(() => {
  cleanup();
  store.getState().abandonGame();
  vi.useRealTimers();
});

describe('letter-race store', () => {
  it('remembers the round length so the time bar never runs past 100% on easy', () => {
    useGameDifficulty.setState({ difficulty: 'easy' });
    store.getState().startGame();
    const { timeLeft, duration } = store.getState();
    expect(duration).toBe(DIFFICULTY_TIME.easy);
    expect(timeLeft / duration).toBe(1);
  });

  it('abandonGame stops the countdown and keeps the best score', () => {
    store.setState({ best: 70 });
    store.getState().startGame();
    store.getState().abandonGame();
    vi.advanceTimersByTime(60_000);
    expect(store.getState().phase).toBe('menu');
    expect(store.getState().best).toBe(70);
  });

  it('only moves on from an answered question', () => {
    store.getState().startGame();
    const q = store.getState().q;
    store.getState().nextQuestion();
    expect(store.getState().q).toBe(q);
  });
});

describe('LetterRaceGame', () => {
  it('does not finish silently in the background after the player leaves', () => {
    const { unmount } = render(<LetterRaceGame />);
    act(() => { store.getState().startGame(); });

    unmount();
    vi.advanceTimersByTime(60_000);

    expect(store.getState().phase).toBe('menu');
  });
});
