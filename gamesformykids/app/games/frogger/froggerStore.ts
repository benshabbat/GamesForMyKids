import { makePersistStore } from '@/lib/stores/createStore';
import type { PhaseDead } from '@/lib/types';

interface FroggerState {
  phase: PhaseDead;
  score: number;
  best: number;
  lives: number;
  level: number;
}

interface FroggerActions {
  startPlaying: () => void;
  setScore: (score: number, level?: number) => void;
  setLives: (lives: number) => void;
  resetToMenu: () => void;
  endGame: (score: number) => void;
}

export const useFroggerStore = makePersistStore<FroggerState & FroggerActions>(
  'FroggerStore',
  'frogger-best',
  (set, get) => ({
    phase: 'menu',
    score: 0,
    best: 0,
    lives: 3,
    level: 1,
    startPlaying: () => set({ phase: 'playing', score: 0, lives: 3, level: 1 }, false, 'frogger/startPlaying'),
    setScore: (score, level) => set(level === undefined ? { score } : { score, level }, false, 'frogger/setScore'),
    setLives: (lives) => set({ lives }, false, 'frogger/setLives'),
    resetToMenu: () => set({ phase: 'menu' }, false, 'frogger/resetToMenu'),
    endGame: (score) => {
      const best = Math.max(score, get().best);
      set({ phase: 'dead', lives: 0, score, best }, false, 'frogger/endGame');
    },
  }),
  { partialize: (s) => ({ best: s.best }) },
);
