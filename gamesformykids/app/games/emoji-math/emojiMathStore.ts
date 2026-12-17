import { makePersistStore } from '@/lib/stores/createStore';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import { setupLivesTimer } from '@/lib/stores/livesTimerHelpers';
import { makeLivesInitial, DEFAULT_DIFFICULTY_LIVES } from '@/lib/stores/utils/sliceUtils';
import type { LivesGameState } from '@/lib/types';
import { randInt as rnd, shuffle, getRandomItem } from '@/lib/utils';

// ── Question helpers ────────────────────────────────────────────────────────

const EMOJIS = ['🍎','🍊','🍋','🍇','🍓','🫐','🍒','🍑','🥝','🍉','🍍','🥭'];

type Op = '+' | '-';

interface Question {
  a: number; b: number; op: Op; answer: number;
  choices: number[]; emojiA: string; emojiB: string;
}

function pickEmoji() { return getRandomItem(EMOJIS); }

function makeQuestion(level: number): Question {
  const maxNum = Math.min(5 + level * 2, 15);
  const op: Op = level < 3 ? '+' : (Math.random() < 0.6 ? '+' : '-');
  let a: number, b: number;
  if (op === '+') {
    a = rnd(1, maxNum); b = rnd(1, maxNum - a + 1);
  } else {
    a = rnd(2, maxNum); b = rnd(1, a);
  }
  const answer = op === '+' ? a + b : a - b;
  const wrong = new Set<number>();
  while (wrong.size < 3) {
    const w = answer + rnd(-3, 3);
    if (w !== answer && w >= 0 && w <= 20) wrong.add(w);
  }
  const choices = shuffle([...wrong, answer]);
  const e1 = pickEmoji()!, e2 = op === '+' ? pickEmoji()! : e1;
  return { a, b, op, answer, choices, emojiA: e1, emojiB: e2 };
}

/** Level reached at `score` points: one level per 50 points, never going back down. */
export function levelForScore(score: number, currentLevel: number): number {
  return Math.max(currentLevel, Math.floor(score / 50) + 1);
}

// ── Store ───────────────────────────────────────────────────────────────────

export const TIME_PER_Q = 8;

export const DIFFICULTY_TIME_EM = { easy: 12, medium: TIME_PER_Q, hard: 5 } as const;

/** Seconds allowed per question at the current difficulty — use as the denominator of the time bar. */
export const getTimePerQ = () => DIFFICULTY_TIME_EM[useGameDifficulty.getState().difficulty];
const getInitialLives = () => DEFAULT_DIFFICULTY_LIVES[useGameDifficulty.getState().difficulty];

interface EmojiMathState extends LivesGameState {
  q:      Question;
  level:  number;
  streak: number;
}

interface EmojiMathActions {
  startGame: () => void;
  /** Player left the page mid-game: stop the timers and go back to the menu. */
  abandonGame: () => void;
  tap:       (choice: number) => void;
}

const INITIAL = makeLivesInitial(TIME_PER_Q, { q: makeQuestion(1), level: 1, streak: 0 });

export const useEmojiMathStore = makePersistStore<EmojiMathState & EmojiMathActions>(
  'EmojiMathStore',
  'emoji-math-best',
  (set, get) => {
    const timer = setupLivesTimer({
      name: 'EmojiMathStore', timePerQ: getTimePerQ, feedbackMs: 900, initialLives: getInitialLives,
      set, get,
      // A timed-out question ends the streak just like a wrong tap does.
      getNextUpdates: () => ({
        q: makeQuestion(get().level),
        ...(get().feedback === 'wrong' && { streak: 0 }),
      }),
    });

    return {
      ...INITIAL,

      startGame: () => {
        timer.startGame(() => ({ q: makeQuestion(1), level: 1, streak: 0 }));
      },

      abandonGame: () => {
        timer.stop();
        set({ phase: 'menu', feedback: null }, false, 'EmojiMathStore/abandonGame');
      },

      tap: (choice: number) => {
        const { phase, feedback, q, streak, score, level } = get();
        if (phase !== 'playing' || feedback !== null) return;

        if (choice === q.answer) {
          const newStreak = streak + 1;
          const bonus     = newStreak >= 3 ? 20 : 10;
          const newScore  = score + bonus;
          // One level per 50 points. Scores step by 10 or 20, so a `% 50 === 0` check skipped
          // levels whenever a 20-point answer jumped over a multiple of 50.
          const newLevel  = levelForScore(newScore, level);
          timer.correct(bonus, { streak: newStreak, level: newLevel });
        } else {
          timer.wrong({ streak: 0 });
        }
      },
    };
  },
  { partialize: (s) => ({ best: s.best }) },
);
