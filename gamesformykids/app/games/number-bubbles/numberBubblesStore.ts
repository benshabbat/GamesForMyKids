import { makeStore } from '@/lib/stores/createStore';
import type { PhaseResults as Phase } from '@/lib/types';
import { shuffle } from '@/lib/utils';

// ── Data helpers ───────────────────────────────────────────────────────────

const BUBBLE_COLORS = [
  'bg-red-400','bg-blue-400','bg-green-400','bg-yellow-400',
  'bg-purple-400','bg-pink-400','bg-orange-400','bg-teal-400',
  'bg-indigo-400','bg-rose-400','bg-lime-400','bg-cyan-400',
  'bg-fuchsia-400','bg-amber-400','bg-emerald-400',
];

export interface Bubble { id: number; num: number; x: number; y: number; color: string; popped: boolean; }

/**
 * Bubbles sit in distinct cells of this grid (x/y are the cell centre, as % of the play area,
 * plus a small jitter). Fully random positions let a later bubble cover an earlier one
 * completely — the child could then never tap the number that is due, and the round was stuck.
 */
const GRID_COLS = 5;
const GRID_ROWS = 7;
/** Every bubble needs its own cell, so later levels stop growing at this many bubbles. */
export const MAX_BUBBLES = GRID_COLS * GRID_ROWS;
/** Max offset from the cell centre, as a fraction of the cell — small enough that a neighbour never hides a number. */
const JITTER = 0.1;

/** Number of bubbles in level `lvl`: 8, 11, 14, … capped at MAX_BUBBLES. */
export function bubbleCount(lvl: number): number {
  return Math.min(5 + lvl * 3, MAX_BUBBLES);
}

export function makeBubbles(count: number, startId: number): Bubble[] {
  const cells = shuffle(Array.from({ length: MAX_BUBBLES }, (_, i) => i)).slice(0, Math.min(count, MAX_BUBBLES));
  const jitter = () => (Math.random() * 2 - 1) * JITTER;
  return cells.map((cell, i) => {
    const n = i + 1;
    return {
      id:     startId + i,
      num:    n,
      x:      ((cell % GRID_COLS) + 0.5 + jitter()) / GRID_COLS * 100,
      y:      (Math.floor(cell / GRID_COLS) + 0.5 + jitter()) / GRID_ROWS * 100,
      color:  BUBBLE_COLORS[n % BUBBLE_COLORS.length]!,
      popped: false,
    };
  });
}

type Best = { level: number; time: number } | null;

/** Best result so far: the highest level, and for the same level the fastest time. */
export function betterBest(best: Best, level: number, time: number): Best {
  if (!best || level > best.level || (level === best.level && time < best.time)) return { level, time };
  return best;
}

// ── Store ──────────────────────────────────────────────────────────────────

interface NumberBubblesState {
  phase:         Phase;
  level:         number;
  bubbles:       Bubble[];
  next:          number;
  elapsed:       number;
  best:          Best;
  wrong:         boolean;
  nextBubbleId:  number;
}

interface NumberBubblesActions {
  startGame:  () => void;
  startRound: (lvl: number) => void;
  nextLevel:  () => void;
  tap:        (bubble: Bubble) => void;
  tick:       (elapsed: number) => void;
  clearWrong: () => void;
}

const INITIAL: NumberBubblesState = {
  phase: 'menu', level: 1, bubbles: [], next: 1,
  elapsed: 0, best: null, wrong: false, nextBubbleId: 0,
};

export const useNumberBubblesStore = makeStore<NumberBubblesState & NumberBubblesActions>(
  'NumberBubblesStore',
  (set, get) => ({
    ...INITIAL,

    startGame: () => get().startRound(1),

    startRound: (lvl: number) => {
      const id = get().nextBubbleId;
      const count = bubbleCount(lvl);
      set(
        { phase: 'playing', level: lvl, bubbles: makeBubbles(count, id), next: 1, elapsed: 0, wrong: false, nextBubbleId: id + count },
        false, 'bubbles/startRound',
      );
    },

    nextLevel: () => get().startRound(get().level + 1),

    tick: (elapsed) => set({ elapsed }, false, 'bubbles/tick'),

    clearWrong: () => set({ wrong: false }, false, 'bubbles/clearWrong'),

    tap: (bubble: Bubble) => {
      const { phase, bubbles, next, level, best, elapsed } = get();
      if (phase !== 'playing' || bubble.popped) return;

      if (bubble.num !== next) {
        set({ wrong: true }, false, 'bubbles/wrong');
        return;
      }

      const updated   = bubbles.map(b => b.id === bubble.id ? { ...b, popped: true } : b);
      const allPopped = updated.every(b => b.popped);

      if (allPopped) {
        set({ bubbles: updated, next: next + 1, phase: 'results', best: betterBest(best, level, elapsed) }, false, 'bubbles/complete');
      } else {
        set({ bubbles: updated, next: next + 1 }, false, 'bubbles/pop');
      }
    },
  }),
);
