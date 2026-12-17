import type { PuzzlePiece } from './puzzleTypes';

export const isPieceInCorrectPosition = (
  piece: PuzzlePiece,
  targetRow: number,
  targetCol: number
): boolean => {
  return piece.correctRow === targetRow && piece.correctCol === targetCol;
};

export const calculateFinalScore = (
  baseScore: number,
  timer: number,
  completionBonus = 50,
  timeBonus = 300
): number => {
  return baseScore + completionBonus + Math.max(0, timeBonus - timer);
};
