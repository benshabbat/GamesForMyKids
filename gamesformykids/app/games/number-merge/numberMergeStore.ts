'use client';
import { create } from 'zustand';

type Phase = 'menu' | 'playing' | 'result';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Ball {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  value: number; // 1-5 when dropped; merges make the sums 2, 4, 6, 8, 10, 12, 16, 20, …
  radius: number;
  merging: boolean;
  merged: boolean;
  /** Physics ticks since this ball was dropped / created by a merge. */
  age: number;
}

interface NumberMergeState {
  phase: Phase;
  difficulty: Difficulty;
  balls: Ball[];
  nextId: number;
  dropX: number;        // current drop cursor X position
  nextValue: number;    // next ball value to drop (preview)
  score: number;
  highScore: number;
  targetScore: number;  // goal based on difficulty
  gameOver: boolean;
  mergeFlash: { x: number; y: number; value: number; id: number } | null;
}

interface NumberMergeActions {
  startGame: (difficulty: Difficulty) => void;
  /**
   * Drops the next ball. Pass the board as the canvas has it now: the store's copy is only
   * synced every few frames, so building on it brought back balls that had merged since —
   * they merged again and scored twice.
   */
  dropBall: (currentBalls?: Ball[]) => void;
  setDropX: (x: number) => void;
  setBalls: (balls: Ball[]) => void;
  addScore: (points: number) => void;
  triggerMergeFlash: (x: number, y: number, value: number) => void;
  clearMergeFlash: () => void;
  endGame: () => void;
  restart: () => void;
}

/** Ball radius grows with the value up to 10; bigger sums stay that size so they still fit the board. */
const MAX_RADIUS_VALUE = 10;
const RADIUS_FOR_VALUE = (v: number) => 12 + Math.min(v, MAX_RADIUS_VALUE) * 4;

const TARGET_SCORES: Record<Difficulty, number> = {
  easy: 200,
  medium: 500,
  hard: 1000,
};

let _nextFlashId = 0;

export const useNumberMergeStore = create<NumberMergeState & NumberMergeActions>((set, get) => ({
  phase: 'menu',
  difficulty: 'easy',
  balls: [],
  nextId: 1,
  dropX: 160,
  nextValue: 1,
  score: 0,
  highScore: 0,
  targetScore: TARGET_SCORES.easy,
  gameOver: false,
  mergeFlash: null,

  startGame: (difficulty) => {
    set({
      phase: 'playing',
      difficulty,
      balls: [],
      nextId: 1,
      dropX: 160,
      nextValue: randomValue(),
      score: 0,
      targetScore: TARGET_SCORES[difficulty],
      gameOver: false,
      mergeFlash: null,
    });
  },

  dropBall: (currentBalls) => {
    const { dropX, nextValue, nextId } = get();
    const balls = currentBalls ? currentBalls.map(b => ({ ...b })) : get().balls;
    const radius = RADIUS_FOR_VALUE(nextValue);
    const newBall: Ball = {
      id: nextId,
      x: dropX,
      y: radius + 2,
      vx: 0,
      vy: 0,
      value: nextValue,
      radius,
      merging: false,
      merged: false,
      age: 0,
    };
    set({
      balls: [...balls, newBall],
      nextId: nextId + 1,
      nextValue: randomValue(),
    });
  },

  setDropX: (x) => set({ dropX: x }),

  setBalls: (balls) => set({ balls }),

  addScore: (points) => {
    const { score, targetScore, highScore } = get();
    const newScore = score + points;
    set({
      score: newScore,
      highScore: Math.max(highScore, newScore),
      phase: newScore >= targetScore ? 'result' : 'playing',
    });
  },

  triggerMergeFlash: (x, y, value) => {
    set({ mergeFlash: { x, y, value, id: ++_nextFlashId } });
  },

  clearMergeFlash: () => set({ mergeFlash: null }),

  endGame: () => {
    const { score, highScore } = get();
    set({ phase: 'result', gameOver: true, highScore: Math.max(score, highScore) });
  },

  restart: () => set({ phase: 'menu', difficulty: 'easy', balls: [], nextId: 1, dropX: 160, nextValue: 1, score: 0, targetScore: TARGET_SCORES.easy, gameOver: false, mergeFlash: null }),
}));

function randomValue(): number {
  // Drop values 1-5 to keep game manageable
  return Math.ceil(Math.random() * 5);
}

export { RADIUS_FOR_VALUE };
