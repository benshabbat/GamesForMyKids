import { makePersistStore } from '@/lib/stores/createStore';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import { setupLivesTimer } from '@/lib/stores/livesTimerHelpers';
import { makeLivesInitial, DEFAULT_DIFFICULTY_LIVES } from '@/lib/stores/utils/sliceUtils';
import type { LivesGameState } from '@/lib/types';
import { shuffle } from '@/lib/utils';

// ── Color data ──────────────────────────────────────────────────────────────

const COLORS = [
  { name: 'אדום',  bg: 'bg-red-600',    text: 'text-white',    hex: '#ef4444', emoji: '🔴' },
  { name: 'כחול',  bg: 'bg-blue-600',   text: 'text-white',    hex: '#3b82f6', emoji: '🔵' },
  { name: 'ירוק',  bg: 'bg-green-500',  text: 'text-gray-900', hex: '#22c55e', emoji: '🟢' },
  { name: 'צהוב',  bg: 'bg-yellow-400', text: 'text-gray-900', hex: '#facc15', emoji: '🟡' },
  { name: 'סגול',  bg: 'bg-purple-600', text: 'text-white',    hex: '#a855f7', emoji: '🟣' },
  { name: 'כתום',  bg: 'bg-orange-500', text: 'text-gray-900', hex: '#f97316', emoji: '🟠' },
  { name: 'ורוד',  bg: 'bg-pink-400',   text: 'text-gray-900', hex: '#f472b6', emoji: '💗' },
  { name: 'תכלת',  bg: 'bg-cyan-400',   text: 'text-gray-900', hex: '#22d3ee', emoji: '💠' },
];

type ColorItem = typeof COLORS[number];

interface Question {
  target:  ColorItem;
  options: ColorItem[];
}

function makeQuestion(): Question {
  const shuffled = shuffle(COLORS) as ColorItem[];
  return { target: shuffled[0]!, options: shuffle(shuffled.slice(0, 4)) };
}

// ── Store ───────────────────────────────────────────────────────────────────

export const TIME_PER_Q = 5;

const DIFFICULTY_TIME_CT = { easy: 8, medium: TIME_PER_Q, hard: 3 } as const;

/** Seconds allowed per question at the current difficulty — use as the denominator of the time bar. */
export const getTimePerQ = () => DIFFICULTY_TIME_CT[useGameDifficulty.getState().difficulty];
const getInitialLives = () => DEFAULT_DIFFICULTY_LIVES[useGameDifficulty.getState().difficulty];

interface ColorTapState extends LivesGameState {
  question: Question;
}

interface ColorTapActions {
  startGame: () => void;
  /** Player left the page mid-game: stop the timers and go back to the menu. */
  abandonGame: () => void;
  handleTap: (color: ColorItem) => void;
}

const INITIAL = makeLivesInitial(TIME_PER_Q, { question: makeQuestion() });

export const useColorTapStore = makePersistStore<ColorTapState & ColorTapActions>(
  'ColorTapStore',
  'color-tap-best',
  (set, get) => {
    const timer = setupLivesTimer({
      name: 'ColorTapStore', timePerQ: getTimePerQ, feedbackMs: 700, initialLives: getInitialLives,
      set, get,
      getNextUpdates: () => ({ question: makeQuestion() }),
    });

    return {
      ...INITIAL,

      startGame: () => {
        timer.startGame(() => ({ question: makeQuestion() }));
      },

      abandonGame: () => {
        timer.stop();
        set({ phase: 'menu', feedback: null }, false, 'ColorTapStore/abandonGame');
      },

      handleTap: (color: ColorItem) => {
        const { phase, feedback, question } = get();
        if (phase !== 'playing' || feedback !== null) return;
        if (color === question.target) timer.correct(10);
        else timer.wrong();
      },
    };
  },
  { partialize: (s) => ({ best: s.best }) },
);
