'use client';
import { create } from 'zustand';
import { ROOMS, type Room, type Hotspot, type Puzzle } from './components/puzzleData';
import { getRandomItem } from '@/lib/utils';

type Phase = 'menu' | 'playing' | 'result';

interface State {
  phase: Phase;
  room: Room | null;
  solvedIds: Set<string>;
  revealedDigits: string[]; // digits in order revealed
  activePuzzle: { hotspot: Hotspot; puzzle: Puzzle } | null;
  funMessage: string | null;
  score: number;
  hintsUsed: number;
  /** Per puzzle (hotspot id), the wrong options its hints already ruled out. */
  hintsByPuzzle: Record<string, string[]>;
}

interface Actions {
  startGame: (roomId: string) => void;
  clickHotspot: (hotspotId: string) => void;
  submitAnswer: (answer: string) => boolean; // returns isCorrect
  dismissOverlay: () => void;
  applyHint: () => string | null; // returns hint text or null if none left
  resetGame: () => void;
}

const INITIAL: State = {
  phase: 'menu',
  room: null,
  solvedIds: new Set(),
  revealedDigits: [],
  activePuzzle: null,
  funMessage: null,
  score: 0,
  hintsUsed: 0,
  hintsByPuzzle: {},
};

export const useEscapeRoomStore = create<State & Actions>((set, get) => ({
  ...INITIAL,

  startGame: (roomId) => {
    const room = ROOMS.find(r => r.id === roomId) ?? ROOMS[0]!;
    set({ phase: 'playing', room, solvedIds: new Set(), revealedDigits: [], activePuzzle: null, funMessage: null, score: 0, hintsUsed: 0, hintsByPuzzle: {} });
  },

  clickHotspot: (hotspotId) => {
    const { room, solvedIds } = get();
    if (!room) return;
    const hotspot = room.hotspots.find(h => h.id === hotspotId);
    if (!hotspot) return;
    if (solvedIds.has(hotspotId)) return;

    if (hotspot.puzzle) {
      set({ activePuzzle: { hotspot, puzzle: hotspot.puzzle }, funMessage: null });
    } else if (hotspot.funMessage) {
      set({ funMessage: hotspot.funMessage, activePuzzle: null });
    }
  },

  submitAnswer: (answer) => {
    const { activePuzzle, solvedIds, revealedDigits, room, score, hintsByPuzzle } = get();
    // Already solved (overlay is still showing its success message) — don't score twice.
    if (!activePuzzle || !room || solvedIds.has(activePuzzle.hotspot.id)) return false;

    const isCorrect = answer === activePuzzle.puzzle.answer;
    if (isCorrect) {
      const newSolved = new Set(solvedIds);
      newSolved.add(activePuzzle.hotspot.id);
      const newDigits = [...revealedDigits, activePuzzle.puzzle.digit];
      const puzzleHotspots = room.hotspots.filter(h => h.puzzle !== null);
      const allSolved = newSolved.size >= puzzleHotspots.length;
      // activePuzzle stays set so PuzzleOverlay can show its success message;
      // the overlay calls dismissOverlay when it is done.
      set({
        solvedIds: newSolved,
        revealedDigits: newDigits,
        // Each hint costs 5 points on the puzzle it was used on. (Counting every hint used so far
        // in the room charged an early hint again on every later puzzle.)
        score: score + 100 - (hintsByPuzzle[activePuzzle.hotspot.id]?.length ?? 0) * 5,
        phase: allSolved ? 'result' : 'playing',
      });
    }
    return isCorrect;
  },

  dismissOverlay: () => {
    set({ activePuzzle: null, funMessage: null });
  },

  applyHint: () => {
    const { activePuzzle, hintsUsed, hintsByPuzzle } = get();
    if (!activePuzzle || hintsUsed >= 3) return null;
    const id = activePuzzle.hotspot.id;
    const ruledOut = hintsByPuzzle[id] ?? [];
    // Never spend a hint on an option an earlier hint already ruled out.
    const left = activePuzzle.puzzle.wrongOptions.filter(o => !ruledOut.includes(o));
    if (left.length === 0) return null;
    const eliminated = getRandomItem(left)!;
    set({ hintsUsed: hintsUsed + 1, hintsByPuzzle: { ...hintsByPuzzle, [id]: [...ruledOut, eliminated] } });
    return `הרמז: התשובה היא לא "${eliminated}".`;
  },

  resetGame: () => {
    set({ ...INITIAL, solvedIds: new Set(), hintsByPuzzle: {} });
  },
}));
