import { HEBREW_ALPHABET } from '@/lib/constants/hebrewAlphabet';
import { HEBREW_WORD_NIKUD } from '@/lib/constants/hebrewWords';
import { makePersistStore } from '@/lib/stores/createStore';
import { setupGameTimer } from '@/lib/stores/gameTimerHelpers';
import { scoreRaceAnswer } from '@/lib/stores/raceScoring';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import type { PhaseDead as Phase } from '@/lib/types';
import { shuffle, getRandomItem } from '@/lib/utils';

export const GAME_TIME = 30;

export const DIFFICULTY_TIME = { easy: 45, medium: 30, hard: 20 } as const;

// ── Word-letter dataset ─────────────────────────────────────────────────────

const WORDS: Array<{ word: string; emoji: string; letter: string }> = [
  { word: 'ארנב', emoji: '🐰', letter: 'א' },
  { word: 'בלון', emoji: '🎈', letter: 'ב' },
  { word: 'גמל', emoji: '🐪', letter: 'ג' },
  { word: 'דגל', emoji: '🚩', letter: 'ד' },
  { word: 'הר', emoji: '⛰️', letter: 'ה' },
  { word: 'ורד', emoji: '🌹', letter: 'ו' },
  { word: 'זאב', emoji: '🐺', letter: 'ז' },
  { word: 'חתול', emoji: '🐱', letter: 'ח' },
  { word: 'טבעת', emoji: '💍', letter: 'ט' },
  { word: 'ילד', emoji: '👦', letter: 'י' },
  { word: 'כלב', emoji: '🐶', letter: 'כ' },
  { word: 'לב', emoji: '❤️', letter: 'ל' },
  { word: 'מכונית', emoji: '🚗', letter: 'מ' },
  { word: 'נחש', emoji: '🐍', letter: 'נ' },
  { word: 'ספל', emoji: '☕', letter: 'ס' },
  { word: 'עוגה', emoji: '🎂', letter: 'ע' },
  { word: 'פיל', emoji: '🐘', letter: 'פ' },
  { word: 'צב', emoji: '🐢', letter: 'צ' },
  { word: 'קוף', emoji: '🐒', letter: 'ק' },
  { word: 'ראש', emoji: '👤', letter: 'ר' },
  { word: 'שמש', emoji: '☀️', letter: 'ש' },
  { word: 'תפוח', emoji: '🍎', letter: 'ת' },
  { word: 'אוטובוס', emoji: '🚌', letter: 'א' },
  { word: 'בננה', emoji: '🍌', letter: 'ב' },
  { word: 'גזר', emoji: '🥕', letter: 'ג' },
  { word: 'דבורה', emoji: '🐝', letter: 'ד' },
  { word: 'הליקופטר', emoji: '🚁', letter: 'ה' },
  { word: 'זברה', emoji: '🦓', letter: 'ז' },
  { word: 'חילזון', emoji: '🐌', letter: 'ח' },
  { word: 'ירח', emoji: '🌙', letter: 'י' },
  { word: 'כוכב', emoji: '⭐', letter: 'כ' },
  { word: 'לימון', emoji: '🍋', letter: 'ל' },
  { word: 'מלון', emoji: '🍈', letter: 'מ' },
  { word: 'נמלה', emoji: '🐜', letter: 'נ' },
  { word: 'סוס', emoji: '🐴', letter: 'ס' },
  { word: 'עגלה', emoji: '🛒', letter: 'ע' },
  { word: 'פרה', emoji: '🐄', letter: 'פ' },
  { word: 'צפרדע', emoji: '🐸', letter: 'צ' },
  { word: 'קשת', emoji: '🌈', letter: 'ק' },
  { word: 'רכבת', emoji: '🚂', letter: 'ר' },
  { word: 'שן', emoji: '🦷', letter: 'ש' },
  { word: 'תרנגול', emoji: '🐓', letter: 'ת' },
];

/** Pointed forms of the words HEBREW_WORD_NIKUD does not cover, for TTS only. */
const EXTRA_NIKUD: Record<string, string> = {
  'בלון': 'בָּלוֹן', 'דגל': 'דֶּגֶל', 'ורד': 'וֶרֶד', 'זאב': 'זְאֵב', 'טבעת': 'טַבַּעַת',
  'נחש': 'נָחָשׁ', 'ספל': 'סֵפֶל', 'עוגה': 'עוּגָה', 'צב': 'צָב', 'ראש': 'רֹאשׁ',
  'אוטובוס': 'אוֹטוֹבּוּס', 'דבורה': 'דְּבוֹרָה', 'הליקופטר': 'הֶלִיקוֹפְּטֶר', 'זברה': 'זֶבְּרָה',
  'חילזון': 'חִלָּזוֹן', 'לימון': 'לִימוֹן', 'נמלה': 'נְמָלָה', 'עגלה': 'עֶגְלָה',
  'צפרדע': 'צְפַרְדֵּעַ', 'קשת': 'קֶשֶׁת', 'רכבת': 'רַכֶּבֶת',
};

interface LetterQuestion {
  emoji: string;
  word: string;
  /** The word with niqqud, for TTS only. */
  spoken: string;
  answer: string;
  choices: string[];
}

function makeLetterQ(): LetterQuestion {
  const item = getRandomItem(WORDS)!;
  const wrong = new Set<string>();
  while (wrong.size < 3) {
    const l = getRandomItem(HEBREW_ALPHABET);
    if (l !== item.letter) wrong.add(l);
  }
  return {
    emoji: item.emoji,
    word: item.word,
    spoken: (HEBREW_WORD_NIKUD as Record<string, string>)[item.word] ?? EXTRA_NIKUD[item.word] ?? item.word,
    answer: item.letter,
    choices: shuffle([...wrong, item.letter]),
  };
}

// ── Store ────────────────────────────────────────────────────────────────────

interface State {
  phase:    Phase;
  q:        LetterQuestion;
  score:    number;
  best:     number;
  timeLeft: number;
  /** Seconds the round started with (depends on difficulty) — the time bar is a share of it. */
  duration: number;
  feedback: 'correct' | 'wrong' | null;
  streak:   number;
  total:    number;
  correct:  number;
}

interface Actions {
  startGame:    () => void;
  /** Stops the countdown and returns to the menu (the player left mid-round). */
  abandonGame:  () => void;
  tap:          (choice: string) => void;
  nextQuestion: () => void;
}

const INITIAL: State = {
  phase: 'menu', q: makeLetterQ(), score: 0, best: 0,
  timeLeft: GAME_TIME, duration: GAME_TIME, feedback: null, streak: 0, total: 0, correct: 0,
};

export const useLetterRaceStore = makePersistStore<State & Actions>(
  'LetterRaceStore',
  'letter-race-best',
  (set, get) => {
    const timer = setupGameTimer({
      name: 'letterRace',
      set,
      get,
      onEnd: () => {
        const { score, best } = get();
        set({ timeLeft: 0, phase: 'dead', best: Math.max(best, score) }, false, 'letterRace/gameOver');
      },
    });

    return {
      ...INITIAL,

      startGame: () => {
        const diff = useGameDifficulty.getState().difficulty;
        timer.stop();
        const duration = DIFFICULTY_TIME[diff];
        set({ ...INITIAL, phase: 'playing', best: get().best, q: makeLetterQ(), timeLeft: duration, duration }, false, 'letterRace/startGame');
        timer.start();
      },

      abandonGame: () => {
        timer.stop();
        set({ ...INITIAL, best: get().best, q: makeLetterQ() }, false, 'letterRace/abandonGame');
      },

      tap: (choice: string) => {
        const s = get();
        if (s.phase !== 'playing' || s.feedback !== null) return;
        const ok = choice === s.q.answer;
        set(scoreRaceAnswer(s, ok), false, ok ? 'letterRace/correct' : 'letterRace/wrong');
      },

      nextQuestion: () => {
        // Only an answered question moves on (the feedback timer can fire from more than one
        // mounted copy of the game hook).
        if (get().feedback === null) return;
        set({ feedback: null, q: makeLetterQ() }, false, 'letterRace/nextQ');
      },
    };
  },
  { partialize: (s) => ({ best: s.best }) },
);
