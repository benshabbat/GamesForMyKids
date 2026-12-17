/**
 * ===============================================
 * טיפוסים ל-PuzzleContext
 * ===============================================
 */

// Import types from utils
import { PuzzlePiece } from '../utils/puzzleUtils';
import { SimplePuzzle } from '../constants/simplePuzzlesData';

export interface TouchState {
  draggedPiece: PuzzlePiece | null;
  offset: { x: number; y: number };
  isDragging: boolean;
  dragPosition: { x: number; y: number };
}

export interface PuzzleState {
  // Game State
  gameStarted: boolean;
  isCompleted: boolean;
  timer: number;
  difficulty: number;
  score: number;
  
  // UI State
  showHints: boolean;
  showDebug: boolean;
  showHelp: boolean;
  
  // Puzzle Data
  pieces: PuzzlePiece[];
  placedPieces: (PuzzlePiece | null)[];
  
  // Image Management
  image: HTMLImageElement | null;
  imageLoaded: boolean;
  
  // Drag & Drop
  draggedPiece: PuzzlePiece | null;
  touchState: TouchState;
  
  // Simple Puzzle Mode
  selectedPuzzle: SimplePuzzle | null;
}

