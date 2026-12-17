import { makePersistStore } from '@/lib/stores/createStore';
import { setupGameTimer } from '@/lib/stores/gameTimerHelpers';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import type { ArithOp as Op, PhaseDead as Phase } from '@/lib/types';
import { randInt as rnd, shuffle } from '@/lib/utils';

export const DIFFICULTY_TIME = { easy: 45, medium: 30, hard: 20 } as const;

/** How long the ✅ / ❌ (with the right answer) stays on screen before the next question. */
const FEEDBACK_MS = { correct: 500, wrong: 1000 } as const;

// ── Question helpers ────────────────────────────────────────────────────────

interface Question { text: string; answer: number; choices: number[]; }

/** Difficulty step (0-based) — the questions get harder every 30 points. */
const stepFor = (score: number) => Math.floor(score / 30);
/** The 1-based level the child reached, as saved with the result. */
export const mathRaceLevel = (score: number) => stepFor(score) + 1;

function makeQ(score: number): Question {
  const level = stepFor(score);
  let a: number, b: number, op: Op, answer: number;
  if (level < 3) {
    op = '+'; a = rnd(1, 10 + level * 5); b = rnd(1, 10 + level * 3);
    answer = a + b;
  } else if (level < 6) {
    op = Math.random() < 0.5 ? '+' : '-';
    a = rnd(5, 20); b = rnd(1, op === '-' ? a : 15);
    answer = op === '+' ? a + b : a - b;
  } else {
    op = Math.random() < 0.4 ? '×' : (Math.random() < 0.5 ? '+' : '-');
    if (op === '×') { a = rnd(2, 9); b = rnd(2, 9); answer = a * b; }
    else if (op === '+') { a = rnd(10, 50); b = rnd(10, 50); answer = a + b; }
    else { a = rnd(20, 60); b = rnd(1, a); answer = a - b; }
  }
  const text = `${a} ${op} ${b} = ?`;
  const wrong = new Set<number>();
  while (wrong.size < 3) {
    const w = answer + rnd(-5, 5) * (level < 3 ? 1 : 2);
    if (w !== answer && w >= 0) wrong.add(w);
  }
  return { text, answer, choices: shuffle([...wrong, answer]) };
}

// ── Store ───────────────────────────────────────────────────────────────────

/** Game length at the default (medium) difficulty. */
export const GAME_TIME = DIFFICULTY_TIME.medium;

interface MathRaceState {
  phase:    Phase;
  q:        Question;
  score:    number;
  best:     number;
  timeLeft: number;
  /** Length of the current game in seconds (depends on the difficulty) — the time bar's 100%. */
  totalTime: number;
  feedback: 'correct' | 'wrong' | null;
  streak:   number;
  total:    number;
  correct:  number;
}

interface MathRaceActions {
  startGame:    () => void;
  /** Player left the page mid-game: stop the timers and go back to the menu. */
  abandonGame:  () => void;
  tap:          (choice: number) => void;
  nextQuestion: () => void;
}

const INITIAL: MathRaceState = {
  phase: 'menu', q: makeQ(0), score: 0, best: 0,
  timeLeft: GAME_TIME, totalTime: GAME_TIME, feedback: null, streak: 0, total: 0, correct: 0,
};

export const useMathRaceStore = makePersistStore<MathRaceState & MathRaceActions>(
  'MathRaceStore',
  'math-race-best',
  (set, get) => {
    // Module-level like the countdown, so it is shared by every component showing the game
    // and can be cancelled on restart / game over / leaving the page.
    let feedbackId: ReturnType<typeof setTimeout> | null = null;
    const clearFeedbackTimer = () => {
      if (feedbackId) { clearTimeout(feedbackId); feedbackId = null; }
    };
    const scheduleNextQuestion = (ms: number) => {
      clearFeedbackTimer();
      feedbackId = setTimeout(() => { feedbackId = null; get().nextQuestion(); }, ms);
    };

    const timer = setupGameTimer({
      name: 'mathRace',
      set,
      get,
      onEnd: () => {
        clearFeedbackTimer();
        const { score, best } = get();
        set({ timeLeft: 0, phase: 'dead', best: Math.max(best, score) }, false, 'mathRace/gameOver');
      },
    });

    return {
      ...INITIAL,

      startGame: () => {
        const diff = useGameDifficulty.getState().difficulty;
        timer.stop();
        clearFeedbackTimer();
        const totalTime = DIFFICULTY_TIME[diff];
        set({ ...INITIAL, phase: 'playing', best: get().best, q: makeQ(0), timeLeft: totalTime, totalTime }, false, 'mathRace/startGame');
        timer.start();
      },

      abandonGame: () => {
        timer.stop();
        clearFeedbackTimer();
        set({ phase: 'menu', feedback: null }, false, 'mathRace/abandonGame');
      },

      tap: (choice: number) => {
        const { phase, feedback, q, score, streak, total, correct } = get();
        if (phase !== 'playing' || feedback !== null) return;

        const newTotal = total + 1;
        if (choice === q.answer) {
          const newStreak  = streak + 1;
          const pts        = newStreak >= 3 ? 20 : 10;
          set({ score: score + pts, streak: newStreak, total: newTotal, correct: correct + 1, feedback: 'correct' }, false, 'mathRace/correct');
          scheduleNextQuestion(FEEDBACK_MS.correct);
        } else {
          set({ streak: 0, total: newTotal, feedback: 'wrong' }, false, 'mathRace/wrong');
          scheduleNextQuestion(FEEDBACK_MS.wrong);
        }
      },

      nextQuestion: () => {
        if (get().phase !== 'playing') return;
        set({ feedback: null, q: makeQ(get().score) }, false, 'mathRace/nextQ');
      },
    };
  },
  { partialize: (s) => ({ best: s.best }) },
);
