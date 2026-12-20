'use client';
import { create } from 'zustand';
import {
  START_LIVES, WAVE_DATA, PATH, POINTS, buildWaveWords,
  type Enemy, type Feedback,
} from './letterDefenderConfig';

interface State {
  phase: 'idle' | 'playing' | 'gameOver';
  wave: number;
  lives: number;
  score: number;
  enemies: Enemy[];
  targetWord: string;
  enemiesToSpawn: string[];
  feedback: Feedback | null;
  /** Bumped whenever a word leaves play, to schedule removing it after its animation. */
  removals: number;
}
interface Actions {
  startGame: () => void;
  restartGame: () => void;
  tapEnemy: (id: number) => void;
  spawnNext: () => void;
  tick: () => void;
  pruneDying: () => void;
  advanceWave: () => void;
  clearFeedback: () => void;
}

let nextId = 0;
let feedbackSeq = 0;
const feedback = (text: string, ok: boolean): Feedback => ({ text, ok, seq: ++feedbackSeq });

const INITIAL: State = {
  phase: 'idle',
  wave: 0,
  lives: START_LIVES,
  score: 0,
  enemies: [],
  targetWord: WAVE_DATA[0]?.targetWord ?? '',
  enemiesToSpawn: [],
  feedback: null,
  removals: 0,
};

function buildInitialWave(waveIndex: number): Partial<State> {
  const data = WAVE_DATA[waveIndex];
  if (!data) return {};
  return {
    targetWord: data.targetWord,
    enemiesToSpawn: buildWaveWords(waveIndex),
    enemies: [],
  };
}

const freshGame = (): Partial<State> => {
  nextId = 0;
  return { ...INITIAL, phase: 'playing', ...buildInitialWave(0), wave: 0 };
};

export const useLetterDefenderStore = create<State & Actions>((set, get) => ({
  ...INITIAL,

  startGame: () => set(freshGame()),
  restartGame: () => set(freshGame()),

  tapEnemy: (id) => {
    const { phase, enemies, lives, score, removals } = get();
    if (phase !== 'playing') return;
    const enemy = enemies.find(e => e.id === id);
    if (!enemy || enemy.outcome) return;

    if (enemy.isTarget) {
      const left = lives - 1;
      set({
        enemies: enemies.map(e => (e.id === id ? { ...e, outcome: 'mistake' as const } : e)),
        lives: Math.max(0, left),
        feedback: feedback(`אוי! ${enemy.label} היא המילה הנכונה`, false),
        removals: removals + 1,
        ...(left <= 0 ? { phase: 'gameOver' as const } : {}),
      });
      return;
    }
    set({
      enemies: enemies.map(e => (e.id === id ? { ...e, outcome: 'zapped' as const } : e)),
      score: score + POINTS.zap,
      feedback: feedback(`עצרת את ${enemy.label}!`, true),
      removals: removals + 1,
    });
  },

  spawnNext: () => {
    const { enemiesToSpawn, enemies, targetWord } = get();
    const [label, ...rest] = enemiesToSpawn;
    if (!label) return;
    set({
      enemies: [...enemies, { id: nextId++, pathIndex: 0, label, isTarget: label === targetWord, outcome: null }],
      enemiesToSpawn: rest,
    });
  },

  tick: () => {
    const state = get();
    if (state.phase !== 'playing') return;

    let { lives, score } = state;
    let fb: Feedback | null = null;
    let arrived = 0;
    const enemies = state.enemies.map((e) => {
      if (e.outcome) return e;
      const pathIndex = e.pathIndex + 1;
      if (pathIndex < PATH.length) return { ...e, pathIndex };
      arrived++;
      if (e.isTarget) {
        score += POINTS.home;
        fb = feedback(`🏰 ${e.label} הגיעה הביתה!`, true);
        return { ...e, outcome: 'home' as const };
      }
      lives -= 1;
      fb = feedback(`💔 ${e.label} התגנבה לטירה`, false);
      return { ...e, outcome: 'escaped' as const };
    });

    if (lives <= 0) {
      set({ phase: 'gameOver', lives: 0, score, enemies, feedback: fb ?? state.feedback });
      return;
    }
    set({
      lives, score, enemies,
      ...(fb ? { feedback: fb } : {}),
      ...(arrived ? { removals: state.removals + 1 } : {}),
    });
  },

  pruneDying: () => {
    set(s => ({ enemies: s.enemies.filter(e => !e.outcome) }));
  },

  advanceWave: () => {
    const { wave } = get();
    const next = wave + 1;
    if (next >= WAVE_DATA.length) {
      set({ phase: 'gameOver' });
      return;
    }
    set({ wave: next, ...buildInitialWave(next) });
  },

  clearFeedback: () => set({ feedback: null }),
}));
