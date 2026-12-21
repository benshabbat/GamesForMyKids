import { makePersistStore } from '@/lib/stores/createStore';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import { setupLivesTimer } from '@/lib/stores/livesTimerHelpers';
import { makeLivesInitial, DEFAULT_DIFFICULTY_LIVES } from '@/lib/stores/utils/sliceUtils';
import type { LivesGameState } from '@/lib/types';
import { shuffle } from '@/lib/utils';

// ── Facts data ──────────────────────────────────────────────────────────────

export const FACTS = [
  { fact: 'לכלב יש ארבע רגליים',          answer: true,  emoji: '🐕' },
  { fact: 'השמש היא כוכב',                 answer: true,  emoji: '☀️' },
  { fact: 'דגים נושמים בעזרת ריאות',       answer: false, emoji: '🐟' },
  { fact: 'לעכביש יש שמונה רגליים',        answer: true,  emoji: '🕷️' },
  { fact: 'לירח יש אור משלו',              answer: false, emoji: '🌙' },
  { fact: 'לדולפין יש ריאות',              answer: true,  emoji: '🐬' },
  { fact: 'לנחש יש רגליים',               answer: false, emoji: '🐍' },
  { fact: 'עכביש הוא חרק',                answer: false, emoji: '🕷️' },
  { fact: 'ענבים הם פרי',                 answer: true,  emoji: '🍇' },
  { fact: 'זברה שייכת למשפחת הסוסים',     answer: true,  emoji: '🦓' },
  { fact: 'פינגווין יכול לעוף',           answer: false, emoji: '🐧' },
  { fact: 'תפוח גדל על עץ',              answer: true,  emoji: '🍎' },
  { fact: 'לחתול יש שש רגליים',           answer: false, emoji: '🐈' },
  { fact: 'השמיים כחולים ביום',           answer: true,  emoji: '🌤️' },
  { fact: 'לדבורה יש כנפיים',            answer: true,  emoji: '🐝' },
  { fact: 'בננה היא ירק',                answer: false, emoji: '🍌' },
  { fact: 'ציפורים מטילות ביצים',         answer: true,  emoji: '🐦' },
  { fact: 'לדג יש רגליים',               answer: false, emoji: '🐠' },
  { fact: 'הלב מזרים דם בגוף',           answer: true,  emoji: '❤️' },
  { fact: 'מי הים מלוחים',              answer: true,  emoji: '🌊' },
  { fact: 'קוף אוהב בננות',             answer: true,  emoji: '🐒' },
  { fact: 'לפרפר יש שלושה זוגות כנפיים', answer: false, emoji: '🦋' },
  { fact: 'אריה הוא חיית בית',           answer: false, emoji: '🦁' },
  { fact: 'השלג לבן',                   answer: true,  emoji: '❄️' },
  { fact: 'תות שדה הוא פרי',            answer: true,  emoji: '🍓' },
];

type Fact = typeof FACTS[number];

// ── Store ───────────────────────────────────────────────────────────────────

export const TIME_PER_Q = 12;

export const DIFFICULTY_TIME_TF = { easy: 15, medium: TIME_PER_Q, hard: 8 } as const;

/** Seconds allowed per question at the current difficulty — use as the denominator of the time bar. */
export const getTimePerQ = () => DIFFICULTY_TIME_TF[useGameDifficulty.getState().difficulty];
const getInitialLives = () => DEFAULT_DIFFICULTY_LIVES[useGameDifficulty.getState().difficulty];

interface TrueFalseState extends LivesGameState {
  deck: Fact[];
  idx:  number;
}

interface TrueFalseActions {
  startGame: () => void;
  /** Player left the page mid-game: stop the timers and go back to the menu. */
  abandonGame: () => void;
  answer:    (choice: boolean) => void;
}

const INITIAL = makeLivesInitial(TIME_PER_Q, { deck: shuffle(FACTS), idx: 0 });

export const useTrueFalseStore = makePersistStore<TrueFalseState & TrueFalseActions>(
  'TrueFalseStore',
  'true-false-best',
  (set, get) => {
    const timer = setupLivesTimer({
      name: 'TrueFalseStore', timePerQ: getTimePerQ, feedbackMs: 800, initialLives: getInitialLives,
      set, get,
      getNextUpdates: () => {
        const { deck, idx } = get();
        const nextIdx = idx + 1;
        if (nextIdx >= deck.length) {
          const newDeck = shuffle(FACTS);
          return { deck: newDeck, idx: 0 };
        }
        return { idx: nextIdx };
      },
    });

    return {
      ...INITIAL,

      startGame: () => {
        const deck = shuffle(FACTS);
        timer.startGame(() => ({ deck, idx: 0 }));
      },

      abandonGame: () => {
        timer.stop();
        set({ phase: 'menu', feedback: null }, false, 'TrueFalseStore/abandonGame');
      },

      answer: (choice: boolean) => {
        const { phase, feedback, deck, idx } = get();
        if (phase !== 'playing' || feedback !== null) return;
        if (choice === deck[idx]!.answer) timer.correct(10);
        else timer.wrong();
      },
    };
  },
  { partialize: (s) => ({ best: s.best }) },
);
