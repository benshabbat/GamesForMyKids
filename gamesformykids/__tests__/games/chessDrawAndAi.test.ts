import { beforeEach, describe, expect, it } from 'vitest';
import { INIT, isInsufficientMaterial } from '@/app/games/chess/logic/chessBoardUtils';
import { bestComputerMove, DEFAULT_AI_LEVEL } from '@/app/games/chess/logic/chessAI';
import { getAllValidMoves } from '@/app/games/chess/logic/chessMoveGen';
import { useChessStore } from '@/app/games/chess/store/useChessStore';
import { buildRecord } from '@/app/games/chess/store/chessRecordUtils';
import { makeInitialBoard } from '@/app/games/chess/logic/chessBoardUtils';
import type { Board, Piece } from '@/app/games/chess/logic/chessTypes';

function board(pieces: Record<string, Piece>): Board {
  const b: Board = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => null));
  for (const [key, piece] of Object.entries(pieces)) {
    const [r, c] = key.split(',').map(Number);
    b[r!]![c!] = piece;
  }
  return b;
}

const NO_CASTLING = { wK: false, wQ: false, bK: false, bQ: false };

describe('isInsufficientMaterial', () => {
  it('K v K', () => {
    expect(isInsufficientMaterial(board({ '7,4': 'wK', '0,4': 'bK' }))).toBe(true);
  });
  it('K+B v K and K+N v K, whichever side holds the minor piece', () => {
    expect(isInsufficientMaterial(board({ '7,4': 'wK', '0,4': 'bK', '5,5': 'wB' }))).toBe(true);
    expect(isInsufficientMaterial(board({ '7,4': 'wK', '0,4': 'bK', '2,2': 'bN' }))).toBe(true);
  });
  it('is false while a pawn, rook or queen remains', () => {
    expect(isInsufficientMaterial(board({ '7,4': 'wK', '0,4': 'bK', '6,0': 'wP' }))).toBe(false);
    expect(isInsufficientMaterial(board({ '7,4': 'wK', '0,4': 'bK', '0,0': 'bR' }))).toBe(false);
    expect(isInsufficientMaterial(board({ '7,4': 'wK', '0,4': 'bK', '3,3': 'wQ' }))).toBe(false);
  });
  it('is false with two minor pieces (mate is still possible)', () => {
    expect(isInsufficientMaterial(board({ '7,4': 'wK', '0,4': 'bK', '5,5': 'wB', '2,2': 'bN' }))).toBe(false);
    expect(isInsufficientMaterial(board({ '7,4': 'wK', '0,4': 'bK', '5,5': 'wN', '5,6': 'wN' }))).toBe(false);
  });
  it('is false for the opening position', () => {
    expect(isInsufficientMaterial(makeInitialBoard())).toBe(false);
  });
});

describe('chess store: draw and resignation', () => {
  beforeEach(() => {
    useChessStore.setState({ ...INIT, castling: NO_CASTLING });
  });

  it('capturing down to K v K is a draw, not a win', () => {
    useChessStore.setState({
      phase: 'playing', turn: 'w',
      board: board({ '7,4': 'wK', '0,4': 'bK', '4,0': 'wR', '4,1': 'bN' }),
    });
    // The rook takes the knight, leaving K+R v K — still sufficient
    useChessStore.getState().selectSquare({ row: 4, col: 0 });
    useChessStore.getState().selectSquare({ row: 4, col: 1 });
    expect(useChessStore.getState().phase).toBe('playing');

    // Now a king takes the last minor piece: K v K
    useChessStore.setState({
      phase: 'playing', turn: 'w', selected: null, validMoves: [],
      board: board({ '7,4': 'wK', '0,4': 'bK', '6,4': 'bN' }),
    });
    useChessStore.getState().selectSquare({ row: 7, col: 4 });
    useChessStore.getState().selectSquare({ row: 6, col: 4 });
    const s = useChessStore.getState();
    expect(s.phase).toBe('stalemate');
    expect(s.playerScore).toBe(0);
    expect(s.computerScore).toBe(0);
    expect(s.message).toContain('תיקו');
  });

  it('resigning ends the game as a computer win', () => {
    useChessStore.getState().startGame();
    useChessStore.getState().resign();
    const s = useChessStore.getState();
    expect(s.phase).toBe('checkmate');
    expect(s.turn).toBe('b');
    expect(s.computerScore).toBe(1);
    expect(s.playerScore).toBe(0);
  });

  it('resign does nothing outside a running game', () => {
    useChessStore.getState().resign();
    expect(useChessStore.getState().phase).toBe('menu');
    expect(useChessStore.getState().computerScore).toBe(0);
  });
});

describe('castling notation', () => {
  it('uses the Hebrew word for castling (הצרחה)', () => {
    const short = buildRecord({ from: { row: 7, col: 4 }, to: { row: 7, col: 6 }, castle: 'K' }, 'wK', 'w', null, false, 1);
    const long = buildRecord({ from: { row: 7, col: 4 }, to: { row: 7, col: 2 }, castle: 'Q' }, 'wK', 'w', null, false, 1);
    expect(short.notation).toContain('הצרחה קצרה');
    expect(long.notation).toContain('הצרחה ארוכה');
  });
});

describe('chess AI levels', () => {
  const b = makeInitialBoard();
  const legal = getAllValidMoves(b, 'b', { wK: true, wQ: true, bK: true, bQ: true }, null);

  it('defaults to the gentler level', () => {
    expect(DEFAULT_AI_LEVEL).toBe('easy');
  });

  it('easy returns a legal move whether or not it takes the random branch', () => {
    const castling = { wK: true, wQ: true, bK: true, bQ: true };
    for (const rng of [() => 0, () => 0.99]) {
      const move = bestComputerMove(b, castling, null, 'easy', rng);
      expect(legal).toContainEqual(move);
    }
  });

  it('easy sometimes plays a move other than the best one', () => {
    const position = board({ '0,4': 'bK', '7,4': 'wK', '3,3': 'bR', '3,6': 'wQ' });
    const best = bestComputerMove(position, NO_CASTLING, null, 'easy', () => 0.99);
    expect(best?.to).toEqual({ row: 3, col: 6 });

    // First roll < chance takes the random branch; second roll picks the third-best move
    const rolls = [0, 0.99];
    let n = 0;
    const lessGood = bestComputerMove(position, NO_CASTLING, null, 'easy', () => rolls[n++] ?? 0);
    expect(lessGood?.to).not.toEqual({ row: 3, col: 6 });
  });

  it('normal level takes a hanging queen', () => {
    const position = board({ '0,4': 'bK', '7,4': 'wK', '3,3': 'bR', '3,6': 'wQ' });
    const move = bestComputerMove(position, NO_CASTLING, null, 'normal');
    expect(move?.to).toEqual({ row: 3, col: 6 });
  });
});
