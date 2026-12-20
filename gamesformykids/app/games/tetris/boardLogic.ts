/**
 * Pure Tetris board logic — no React, no Zustand.
 */
import { Board, Piece, Position } from './types';
import { BOARD_WIDTH, BOARD_HEIGHT, EMPTY_ROW } from './constants';

export function checkValidPosition(piece: Piece | null, pos: Position, board: Board): boolean {
  if (!piece) return false;
  for (let y = 0; y < piece.blocks.length; y++) {
    for (let x = 0; x < piece.blocks[y]!.length; x++) {
      if (piece.blocks[y]![x]) {
        const newX = pos.x + x;
        const newY = pos.y + y;
        if (
          newX < 0 ||
          newX >= BOARD_WIDTH ||
          newY >= BOARD_HEIGHT ||
          (newY >= 0 && board[newY]![newX])
        ) {
          return false;
        }
      }
    }
  }
  return true;
}

export function mergePiece(piece: Piece, pos: Position, board: Board): Board {
  const newBoard = board.map(row => [...row]);
  for (let y = 0; y < piece.blocks.length; y++) {
    for (let x = 0; x < piece.blocks[y]!.length; x++) {
      if (piece.blocks[y]![x] && pos.y + y >= 0) {
        newBoard[pos.y + y]![pos.x + x] = piece.color;
      }
    }
  }
  return newBoard;
}

export function findFullLines(board: Board): number[] {
  const lines: number[] = [];
  for (let y = 0; y < board.length; y++) {
    if (board[y]!.every(cell => cell !== 0)) lines.push(y);
  }
  return lines;
}

export function removeLines(board: Board, lines: number[]): Board {
  const lineSet = new Set(lines);
  const remaining = board.filter((_, y) => !lineSet.has(y)).map(row => [...row]);
  while (remaining.length < BOARD_HEIGHT) {
    remaining.unshift([...EMPTY_ROW]);
  }
  return remaining;
}
