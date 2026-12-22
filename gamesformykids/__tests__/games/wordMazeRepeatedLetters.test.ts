// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';

vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => ({ speakHebrew: vi.fn() }));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResultRef: { current: vi.fn() } }),
}));

import { useWordMaze, GRID_SIZE, type Grid, type LetterCell } from '@/app/games/word-maze/useWordMaze';

/** A hand-made maze: start (1,1), a corridor right to (1,5) and a dead end down to (3,1). */
function corridorGrid(): Grid {
  const grid: Grid = Array.from({ length: GRID_SIZE }, () => new Array(GRID_SIZE).fill(false));
  for (const [r, c] of [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [2, 1], [3, 1]] as const) grid[r]![c] = true;
  return grid;
}

const letter = (index: number, ch: string, row: number, col: number): LetterCell =>
  ({ index, letter: ch, row, col, collected: false });

function setup(letters: LetterCell[]) {
  const hook = renderHook(() => useWordMaze());
  act(() => hook.result.current.startGame('easy'));
  hook.result.current.gridRef.current = corridorGrid();
  hook.result.current.playerRef.current = { row: 1, col: 1 };
  hook.result.current.lettersRef.current = letters;
  return hook;
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('word-maze: a word with the same letter twice', () => {
  it('collects the later copy of the letter that is due instead of bouncing, and the word can still be finished', () => {
    // שמש: the first ש is on the corridor, the second in the dead end the child walks into first.
    const { result } = setup([letter(0, 'ש', 1, 3), letter(1, 'מ', 1, 5), letter(2, 'ש', 3, 1)]);
    const move = (dr: number, dc: number) => act(() => result.current.movePlayer(dr, dc));

    move(1, 0); move(1, 0); // down into the dead end, onto the second ש
    expect(result.current.bouncing).toBe(false);
    expect(result.current.nextLetterIndex).toBe(1);
    expect(result.current.playerRef.current).toEqual({ row: 3, col: 1 });

    // Back up and along the corridor: the remaining ש now sits on the only way to the מ.
    move(-1, 0); move(-1, 0); move(0, 1); move(0, 1);
    expect(result.current.bouncing).toBe(false);
    expect(result.current.playerRef.current).toEqual({ row: 1, col: 3 });
    move(0, 1); move(0, 1);
    expect(result.current.nextLetterIndex).toBe(2);

    move(0, -1); move(0, -1); // back to the last ש
    expect(result.current.nextLetterIndex).toBe(3);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(result.current.phase).toBe('win');
  });

  it('still bounces off a letter taken out of order that is not on the way to the next one', () => {
    const { result } = setup([letter(0, 'ש', 3, 1), letter(1, 'מ', 1, 3)]);
    act(() => result.current.movePlayer(0, 1));
    act(() => result.current.movePlayer(0, 1)); // onto the מ while the ש is due

    expect(result.current.bouncing).toBe(true);
    expect(result.current.playerRef.current).toEqual({ row: 1, col: 2 });
    expect(result.current.nextLetterIndex).toBe(0);
  });
});
