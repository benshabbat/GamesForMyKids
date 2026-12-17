'use client';
import { create } from 'zustand';
import { shuffle } from '@/lib/utils';

// ─── Grid geometry ────────────────────────────────────────────────────────────
export const GRID_ROWS = 5;
export const GRID_COLS = 10;

// S-curve path through the 10×5 grid (row, col)
export const PATH: [number, number][] = [
  [0,0],[0,1],[0,2],[0,3],[0,4],
  [1,4],[2,4],[3,4],
  [3,3],[3,2],[3,1],[3,0],
  [4,0],[4,1],[4,2],[4,3],[4,4],[4,5],[4,6],[4,7],[4,8],[4,9],
];
const PATH_SET = new Set(PATH.map(([r, c]) => `${r},${c}`));
export function isOnPath(row: number, col: number) {
  return PATH_SET.has(`${row},${col}`);
}

// ─── Wave data ────────────────────────────────────────────────────────────────
// Each enemy is a real word one letter away from the target word, so the
// child sees look-alike words rather than made-up letter strings.
export const WAVE_DATA = [
  { targetWord: 'שמש', spoken: 'שֶׁמֶשׁ', enemyWords: ['שמן','שמח','שמר','חמש','שמע'] },
  { targetWord: 'כלב', spoken: 'כֶּלֶב', enemyWords: ['חלב','כלה','כלי','שלב','כתב'] },
  { targetWord: 'פרח', spoken: 'פֶּרַח', enemyWords: ['פרה','פרק','קרח','ירח','פרס'] },
  { targetWord: 'גמל', spoken: 'גָּמָל', enemyWords: ['גמר','גמד','נמל','גדל','גיל'] },
  { targetWord: 'ספר', spoken: 'סֵפֶר', enemyWords: ['ספל','ספה','כפר','ספן','סגר'] },
];

// ─── Rules ────────────────────────────────────────────────────────────────────
// The words walk the path to the castle. The child taps the look-alike words to stop them
// and lets the real word through — so reading the word decides every move.
export const START_LIVES = 5;
/** Copies of the real word mixed into each wave. */
export const TARGET_COPIES = 3;
export const POINTS = { zap: 10, home: 10 } as const;

// ─── Types ────────────────────────────────────────────────────────────────────
export type EnemyOutcome = 'zapped' | 'home' | 'mistake' | 'escaped';
export interface Enemy {
  id: number;
  pathIndex: number;
  label: string;
  /** The real word — let it reach the castle. */
  isTarget: boolean;
  /** Set once the word leaves play; it stays on the board for its exit animation. */
  outcome: EnemyOutcome | null;
}
export interface Feedback {
  text: string;
  ok: boolean;
  /** Changes on every event, so the same message twice still re-triggers. */
  seq: number;
}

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

/** The wave's look-alike words with a few copies of the real word, in random order. */
export function buildWaveWords(waveIndex: number): string[] {
  const data = WAVE_DATA[waveIndex];
  if (!data) return [];
  return shuffle([...data.enemyWords, ...Array<string>(TARGET_COPIES).fill(data.targetWord)]);
}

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
