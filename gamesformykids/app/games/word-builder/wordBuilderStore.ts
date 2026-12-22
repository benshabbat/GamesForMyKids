import { makeStore } from '@/lib/stores/createStore';
import type { PhaseResult as Phase } from '@/lib/types';
import { WORD_PUZZLES, type WordPuzzle, shuffleLetters } from './data/words';
import { shuffle } from '@/lib/utils';

// ── Types ──────────────────────────────────────────────────────────────────

interface AvailableLetter { letter: string; used: boolean; }

// ── Store ──────────────────────────────────────────────────────────────────

interface WordBuilderState {
  phase:     Phase;
  puzzles:   WordPuzzle[];
  index:     number;
  score:     number;
  typed:     string[];
  available: AvailableLetter[];
  status:    'idle' | 'correct' | 'wrong';
  /**
   * A wrong try shows the word on screen ("נסה שוב! המילה: …"). After that a retry may still
   * be solved, but it no longer earns the point — otherwise every word could be scored by
   * tapping any order first and then copying the word that was shown.
   */
  revealed:  boolean;
}

interface WordBuilderActions {
  startGame:   () => void;
  pressLetter: (idx: number) => void;
  clearTyped:  () => void;
  next:        () => void;
}

const INITIAL: WordBuilderState = {
  phase: 'menu', puzzles: [], index: 0, score: 0,
  typed: [], available: [], status: 'idle', revealed: false,
};

function makePuzzles(): WordPuzzle[] {
  return shuffle(WORD_PUZZLES).slice(0, 10);
}

function loadLetters(word: string): AvailableLetter[] {
  return shuffleLetters(word).map(l => ({ letter: l, used: false }));
}

export const useWordBuilderStore = makeStore<WordBuilderState & WordBuilderActions>(
  'WordBuilderStore',
  (set, get) => ({
    ...INITIAL,

    startGame: () => {
      const puzzles = makePuzzles();
      set(
        { ...INITIAL, phase: 'playing', puzzles, available: loadLetters(puzzles[0]!.word) },
        false, 'wordBuilder/startGame',
      );
    },

    pressLetter: (idx: number) => {
      const { status, available, typed, puzzles, index, score, revealed } = get();
      if (status !== 'idle') return;
      const letter = available[idx];
      if (!letter || letter.used) return;

      const newTyped  = [...typed, letter.letter];
      const newAvail  = available.map((l, i) => i === idx ? { ...l, used: true } : l);
      const wordLen   = puzzles[index]!.word.length;

      if (newTyped.length < wordLen) {
        set({ typed: newTyped, available: newAvail }, false, 'wordBuilder/press');
        return;
      }

      const attempt = newTyped.join('');
      const correct = attempt === puzzles[index]!.word;
      set(
        {
          typed: newTyped, available: newAvail, status: correct ? 'correct' : 'wrong',
          score: correct && !revealed ? score + 1 : score,
          revealed: revealed || !correct,
        },
        false, `wordBuilder/${correct ? 'correct' : 'wrong'}`,
      );
    },

    clearTyped: () => {
      const { available } = get();
      set(
        { available: available.map(l => ({ ...l, used: false })), typed: [], status: 'idle' },
        false, 'wordBuilder/clear',
      );
    },

    next: () => {
      const { index, puzzles } = get();
      if (index < puzzles.length - 1) {
        const nextIdx = index + 1;
        set(
          { index: nextIdx, available: loadLetters(puzzles[nextIdx]!.word), typed: [], status: 'idle', revealed: false },
          false, 'wordBuilder/next',
        );
      } else {
        set({ phase: 'result' }, false, 'wordBuilder/result');
      }
    },
  }),
);
