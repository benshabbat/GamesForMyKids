import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_AI_LEVEL, DRAW_NO_CAPTURE_LIMIT, bestComputerMove, getAllMoves, isDark,
  isDrawByNoCapture, makeInitialBoard, nextNoCaptureCount,
} from '@/app/games/checkers/damkaLogic';
import { useDamkaStore } from '@/app/games/checkers/damkaStore';
import type { Board, DamkaMove } from '@/app/games/checkers/damkaTypes';

function emptyBoard(): Board {
  return Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => ({ color: null, isKing: false })));
}

const quiet: DamkaMove = { from: { row: 5, col: 0 }, to: { row: 4, col: 1 }, captures: [] };
const capture: DamkaMove = { from: { row: 5, col: 0 }, to: { row: 3, col: 2 }, captures: [{ row: 4, col: 1 }] };

describe('no-capture draw rule', () => {
  it('counts quiet moves and resets on a capture', () => {
    expect(nextNoCaptureCount(0, quiet)).toBe(1);
    expect(nextNoCaptureCount(17, quiet)).toBe(18);
    expect(nextNoCaptureCount(17, capture)).toBe(0);
  });

  it('draws exactly at the limit', () => {
    expect(isDrawByNoCapture(DRAW_NO_CAPTURE_LIMIT - 1)).toBe(false);
    expect(isDrawByNoCapture(DRAW_NO_CAPTURE_LIMIT)).toBe(true);
    expect(DRAW_NO_CAPTURE_LIMIT).toBe(40);
  });
});

describe('damka store draw', () => {
  const kingsBoard = (): Board => {
    const b = emptyBoard();
    b[7]![0] = { color: 'player', isKing: true };
    b[0]![7] = { color: 'computer', isKing: true };
    return b;
  };

  beforeEach(() => {
    useDamkaStore.getState().startGame();
  });

  it('ends in a draw when the player\'s quiet move is the 40th without a capture', () => {
    useDamkaStore.setState({ board: kingsBoard(), noCaptureMoves: DRAW_NO_CAPTURE_LIMIT - 1 });
    useDamkaStore.getState().selectCell({ row: 7, col: 0 });
    const dest = useDamkaStore.getState().validMoves[0]!.to;
    useDamkaStore.getState().selectCell(dest);
    expect(useDamkaStore.getState().phase).toBe('draw');
    expect(useDamkaStore.getState().playerScore).toBe(0);
    expect(useDamkaStore.getState().computerScore).toBe(0);
  });

  it('ends in a draw when the computer\'s quiet move is the 40th', () => {
    useDamkaStore.setState({
      board: kingsBoard(), currentTurn: 'computer', noCaptureMoves: DRAW_NO_CAPTURE_LIMIT - 1,
    });
    useDamkaStore.getState().doComputerMove();
    expect(useDamkaStore.getState().phase).toBe('draw');
  });

  it('keeps playing and counts the move before the limit', () => {
    useDamkaStore.setState({ board: kingsBoard(), noCaptureMoves: 3 });
    useDamkaStore.getState().selectCell({ row: 7, col: 0 });
    useDamkaStore.getState().selectCell(useDamkaStore.getState().validMoves[0]!.to);
    expect(useDamkaStore.getState().phase).toBe('playing');
    expect(useDamkaStore.getState().noCaptureMoves).toBe(4);
  });
});

describe('damka AI levels', () => {
  it('defaults to the gentler level', () => {
    expect(DEFAULT_AI_LEVEL).toBe('easy');
  });

  it('every level returns legal moves from the opening', () => {
    const b = makeInitialBoard();
    const legal = getAllMoves(b, 'computer');
    for (const level of ['easy', 'medium', 'hard'] as const) {
      expect(legal).toContainEqual(bestComputerMove(b, level));
    }
  });

  it('easy can pick any of the near-best moves depending on the roll', () => {
    const b = makeInitialBoard();
    const first = bestComputerMove(b, 'easy', () => 0);
    const last = bestComputerMove(b, 'easy', () => 0.999);
    expect(getAllMoves(b, 'computer')).toContainEqual(first);
    expect(getAllMoves(b, 'computer')).toContainEqual(last);
    expect(first).not.toEqual(last);
  });
});

describe('isDark', () => {
  it('marks the playing squares', () => {
    expect(isDark(0, 1)).toBe(true);
    expect(isDark(0, 0)).toBe(false);
  });
});
