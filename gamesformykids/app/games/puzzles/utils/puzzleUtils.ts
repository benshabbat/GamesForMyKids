// Barrel re-export  split into focused files for maintainability
export type { PuzzlePiece } from './puzzleTypes';
export { createPuzzlePieces } from './puzzlePieceFactory';
export { isPieceInCorrectPosition, calculateFinalScore } from './puzzleScoring';
