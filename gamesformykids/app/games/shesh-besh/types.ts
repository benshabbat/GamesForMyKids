import type { DieValue } from '@/lib/utils/game/rollDie';

// ─────────────────────── Shared types ───────────────────────
export type Side = 'player' | 'computer';
export type GamePhase = 'menu' | 'rolling' | 'moving' | 'computer' | 'won' | 'lost';
export type Die = DieValue;

export interface PointState {
  player: number;
  computer: number;
}

export type SimpleMove = { from: number; to: number; die: Die };
export type TurnSnapshot = {
  points: PointState[];
  barPlayer: number;
  barComputer: number;
  dice: Die[];
};

/** A move currently in flight visually — real state commits only once this clears. */
export type AnimatingMove = { from: number; to: number; side: Side };

// ─────────────────────── State / Actions types ───────────────
export interface SheshState {
  phase: GamePhase;
  points: PointState[];
  barPlayer: number;
  barComputer: number;
  dice: Die[];
  rolledDice: Die[];
  currentTurn: Side;
  playerScore: number;
  computerScore: number;
  message: string;
  selected: number | null;
  validMoves: SimpleMove[];
  turnHistory: TurnSnapshot[];
  animatingMove: AnimatingMove | null;
}

export interface SheshActions {
  startGame: () => void;
  rollDice: () => void;
  selectPoint: (pointIdx: number) => void;
  undoMove: () => void;
}

// ─────────────────────── Initial state ───────────────────────
export const INIT: SheshState = {
  phase: 'menu',
  points: [] as PointState[], // populated at runtime via makeInitialPoints()
  barPlayer: 0, barComputer: 0,
  dice: [], rolledDice: [],
  currentTurn: 'player',
  playerScore: 0, computerScore: 0,
  message: '',
  selected: null, validMoves: [],
  turnHistory: [],
  animatingMove: null,
};
