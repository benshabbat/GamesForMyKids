import { makeStore } from '@/lib/stores/createStore';
import type { PhaseResults as Phase } from '@/lib/types';
import { shuffle } from '@/lib/utils';

// ── Types ──────────────────────────────────────────────────────────────────

interface WordEntry   { word: string; emoji: string; hint: string; }
interface LetterSlot  { ch: string; picked: boolean; idx: number; }
interface PickedLetter { ch: string; srcIdx: number; }

// ── Word data ──────────────────────────────────────────────────────────────

const WORD_LIST: WordEntry[] = [
  { word: 'כלב',    emoji: '🐕', hint: 'חיית מחמד נאמנה' },
  { word: 'חתול',  emoji: '🐈', hint: 'מיאו!' },
  { word: 'ארנב',  emoji: '🐇', hint: 'קופץ ואוהב גזר' },
  { word: 'סוס',   emoji: '🐴', hint: 'חיה שרוכבים עליה' },
  { word: 'פרה',   emoji: '🐄', hint: 'נותנת חלב' },
  { word: 'כבשה',  emoji: '🐑', hint: 'צמר לבן חם' },
  { word: 'דג',    emoji: '🐟', hint: 'שוחה וצוללת' },
  { word: 'ציפור', emoji: '🐦', hint: 'עפה בשמיים' },
  { word: 'תפוח',  emoji: '🍎', hint: 'פרי אדום וטעים' },
  { word: 'בננה',  emoji: '🍌', hint: 'קוף אוהב' },
  { word: 'ענב',   emoji: '🍇', hint: 'אשכולות סגולים' },
  { word: 'שמש',   emoji: '☀️', hint: 'מחממת ומאירה' },
  { word: 'ירח',   emoji: '🌙', hint: 'זורח בלילה' },
  { word: 'ספר',   emoji: '📚', hint: 'קוראים בו סיפורים' },
  { word: 'ים',    emoji: '🌊', hint: 'מים מלוחים וכחולים' },
  { word: 'עץ',    emoji: '🌳', hint: 'גדל עם עלים' },
];

// ── Helpers ────────────────────────────────────────────────────────────────

function scramble(word: string): string[] {
  const letters = [...word];
  let result = shuffle(letters);
  while (result.join('') === word && letters.length > 1) result = shuffle(letters);
  return result;
}

function makeLetters(word: string): LetterSlot[] {
  return scramble(word).map((ch, i) => ({ ch, picked: false, idx: i }));
}

// ── Store ──────────────────────────────────────────────────────────────────

interface WordScrambleState {
  phase:   Phase;
  words:   WordEntry[];
  wIdx:    number;
  letters: LetterSlot[];
  picked:  PickedLetter[];
  score:   number;
  lives:   number;
  shake:   boolean;
  correct: boolean;
}

interface WordScrambleActions {
  startGame:   () => void;
  pickLetter:  (srcIdx: number) => void;
  unpick:      (pIdx: number) => void;
  advanceWord: () => void;
  resetPick:   () => void;
  goToResults: () => void;
}

const INITIAL: WordScrambleState = {
  phase: 'menu', words: [], wIdx: 0, letters: [], picked: [],
  score: 0, lives: 3, shake: false, correct: false,
};

export const useWordScrambleStore = makeStore<WordScrambleState & WordScrambleActions>(
  'WordScrambleStore',
  (set, get) => ({
    ...INITIAL,

    startGame: () => {
      const words = shuffle(WORD_LIST).slice(0, 8);
      set(
        { ...INITIAL, phase: 'playing', words, letters: makeLetters(words[0]!.word) },
        false, 'wordScramble/startGame',
      );
    },

    pickLetter: (srcIdx: number) => {
      const { phase, letters, picked, words, wIdx, score, lives, correct, shake } = get();
      // Out of lives the round is only waiting to show the results; a solved or shaking word is
      // only waiting for its animation — no more picks count.
      if (phase !== 'playing' || lives <= 0 || correct || shake) return;

      const letter = letters[srcIdx];
      if (!letter || letter.picked) return;

      const newLetters = letters.map((l, i) => i === srcIdx ? { ...l, picked: true } : l);
      const newPicked  = [...picked, { ch: letter.ch, srcIdx }];
      set({ letters: newLetters, picked: newPicked }, false, 'wordScramble/pick');

      const currentWord = words[wIdx]!.word;
      if (newPicked.length < currentWord.length) return;

      const attempt = newPicked.map(p => p.ch).join('');
      if (attempt === currentWord) {
        set({ correct: true, score: score + 20 }, false, 'wordScramble/correct');
      } else {
        set({ shake: true, lives: lives - 1 }, false, 'wordScramble/wrong');
      }
    },

    advanceWord: () => {
      // Only a solved word advances — the timer that calls this can fire twice (the game hook is
      // mounted by more than one screen), and a second call must not skip the next word.
      const { words, wIdx, correct } = get();
      if (!correct) return;
      const nextIdx = wIdx + 1;
      if (nextIdx >= words.length) {
        set({ phase: 'results' }, false, 'wordScramble/results');
      } else {
        set(
          { wIdx: nextIdx, letters: makeLetters(words[nextIdx]!.word), picked: [], correct: false, shake: false },
          false, 'wordScramble/nextWord',
        );
      }
    },

    resetPick: () => {
      const { letters } = get();
      set(
        { shake: false, picked: [], letters: letters.map(l => ({ ...l, picked: false })) },
        false, 'wordScramble/resetPick',
      );
    },

    goToResults: () => set({ phase: 'results' }, false, 'wordScramble/results'),

    unpick: (pIdx: number) => {
      const { picked, letters, correct, shake } = get();
      const p = picked[pIdx];
      if (!p || correct || shake) return;
      set(
        {
          letters: letters.map(l => l.idx === p.srcIdx ? { ...l, picked: false } : l),
          picked:  picked.filter((_, i) => i !== pIdx),
        },
        false, 'wordScramble/unpick',
      );
    },
  }),
);
