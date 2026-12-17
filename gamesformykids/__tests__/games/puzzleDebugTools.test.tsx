// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';

vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResultRef: { current: vi.fn() } }),
}));
vi.mock('@/hooks/shared/audio/useGameAudio', () => ({ useGameAudio: () => {} }));

import { usePuzzleStore } from '@/app/games/puzzles/store/puzzleStore';
import { usePuzzleSetup } from '@/app/games/puzzles/usePuzzleSetup';
import SimpleControls from '@/app/games/puzzles/simple/SimpleControls';
import CustomControls from '@/app/games/puzzles/custom/CustomControls';

const store = usePuzzleStore;
const INITIAL = store.getState();

function SetupHarness() {
  usePuzzleSetup();
  return null;
}

beforeEach(() => {
  store.setState(INITIAL, true);
  store.setState({ speak: vi.fn() } as unknown as Parameters<typeof store.setState>[0]);
});

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe('puzzle debug tools', () => {
  it('are hidden from kids on the production site', () => {
    vi.stubEnv('NODE_ENV', 'production');
    const simple = render(<SimpleControls />);
    expect(simple.queryByText(/ניפוי באגים/)).toBeNull();
    simple.unmount();

    const custom = render(<CustomControls />);
    expect(custom.queryByText(/ניפוי באגים/)).toBeNull();
  });

  it('ignore the "d" shortcut on the production site', () => {
    vi.stubEnv('NODE_ENV', 'production');
    render(<SetupHarness />);
    fireEvent.keyDown(window, { key: 'd' });
    expect(store.getState().showDebug).toBe(false);
  });

  it('stay available while developing', () => {
    vi.stubEnv('NODE_ENV', 'development');
    const { getByText } = render(<><SetupHarness /><SimpleControls /></>);
    expect(getByText(/ניפוי באגים/)).toBeTruthy();
    fireEvent.keyDown(window, { key: 'd' });
    expect(store.getState().showDebug).toBe(true);
  });
});

describe('puzzle keyboard shortcuts', () => {
  it('a stray "r" key does not wipe the puzzle', () => {
    const resetGame = vi.fn();
    store.setState({ gameStarted: true, resetGame } as unknown as Parameters<typeof store.setState>[0]);
    render(<SetupHarness />);

    fireEvent.keyDown(window, { key: 'r' });
    fireEvent.keyDown(window, { key: 'R' });

    expect(resetGame).not.toHaveBeenCalled();
  });
});
