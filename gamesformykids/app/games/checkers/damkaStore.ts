import { makeStore } from '@/lib/stores/createStore';
import type { Board, DamkaMove, GamePhase, Pos, Side } from './damkaTypes';

import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import { makeInitialBoard, getAllMoves, applyMove, bestComputerMove, nextNoCaptureCount, isDrawByNoCapture } from './damkaLogic';

// ── Store ──────────────────────────────────────────────────────────────────

interface DamkaState {
  phase:         GamePhase;
  board:         Board;
  selected:      Pos | null;
  validMoves:    DamkaMove[];
  currentTurn:   Side;
  playerScore:   number;
  computerScore: number;
  message:       string;
  /** Moves (both sides) since the last capture, for the no-capture draw rule. */
  noCaptureMoves: number;
}

interface DamkaActions {
  startGame:       () => void;
  selectCell:      (pos: Pos) => void;
  doComputerMove:  () => void;
}

const INITIAL: DamkaState = {
  phase: 'menu', board: makeInitialBoard(), selected: null, validMoves: [],
  currentTurn: 'player', playerScore: 0, computerScore: 0, message: '', noCaptureMoves: 0,
};

export const useDamkaStore = makeStore<DamkaState & DamkaActions>(
  'DamkaStore',
  (set, get) => ({
    ...INITIAL,

    startGame: () => {
      const { playerScore, computerScore } = get();
      set(
        { ...INITIAL, phase: 'playing', board: makeInitialBoard(), playerScore, computerScore, message: 'תורך! בחר אסימון אדום' },
        false, 'damka/startGame',
      );
    },

    doComputerMove: () => {
      const { phase, currentTurn, board, playerScore, computerScore, noCaptureMoves } = get();
      if (phase !== 'playing' || currentTurn !== 'computer') return;

      const move = bestComputerMove(board, useGameDifficulty.getState().difficulty);
      if (!move) {
        set(
          { phase: 'won', playerScore: playerScore + 1, message: '🎉 ניצחת! למחשב אין מהלכים!' },
          false, 'damka/computerNoMoves',
        );
        return;
      }
      const nb = applyMove(board, move);
      const quietMoves = nextNoCaptureCount(noCaptureMoves ?? 0, move);
      const playerMoves = getAllMoves(nb, 'player');
      if (playerMoves.length === 0) {
        set(
          { board: nb, phase: 'lost', computerScore: computerScore + 1, message: '😢 המחשב ניצח!' },
          false, 'damka/computerWon',
        );
      } else if (isDrawByNoCapture(quietMoves)) {
        set(
          { board: nb, phase: 'draw', noCaptureMoves: quietMoves, message: '🤝 תיקו! לא היו לכידות הרבה זמן' },
          false, 'damka/draw',
        );
      } else {
        set(
          { board: nb, currentTurn: 'player', selected: null, validMoves: [], noCaptureMoves: quietMoves, message: 'תורך!' },
          false, 'damka/computerMove',
        );
      }
    },

    selectCell: (pos: Pos) => {
      const { phase, currentTurn, board, selected, validMoves, playerScore, noCaptureMoves } = get();
      if (phase !== 'playing' || currentTurn !== 'player') return;

      const cell = board[pos.row]![pos.col]!;

      const move = validMoves.find(m => m.to.row === pos.row && m.to.col === pos.col);
      if (move) {
        const nb = applyMove(board, move);
        const quietMoves = nextNoCaptureCount(noCaptureMoves ?? 0, move);
        const compMoves = getAllMoves(nb, 'computer');
        if (compMoves.length === 0) {
          set(
            { board: nb, selected: null, validMoves: [], phase: 'won', playerScore: playerScore + 1, message: '🎉 ניצחת!' },
            false, 'damka/playerWon',
          );
          return;
        }
        if (isDrawByNoCapture(quietMoves)) {
          set(
            { board: nb, selected: null, validMoves: [], phase: 'draw', noCaptureMoves: quietMoves, message: '🤝 תיקו! לא היו לכידות הרבה זמן' },
            false, 'damka/draw',
          );
          return;
        }
        set(
          { board: nb, selected: null, validMoves: [], currentTurn: 'computer', noCaptureMoves: quietMoves, message: 'תור המחשב...' },
          false, 'damka/playerMove',
        );
        return;
      }

      if (cell.color !== 'player') {
        set({ selected: null, validMoves: [], message: 'בחר אסימון אדום שלך!' }, false, 'damka/wrongPiece');
        return;
      }

      const allMoves = getAllMoves(board, 'player');
      const mustCapture = allMoves.some(m => m.captures.length > 0);
      const pieceMoves  = allMoves.filter(m => m.from.row === pos.row && m.from.col === pos.col);

      if (pieceMoves.length === 0) {
        const msg = mustCapture ? 'חובה לקפוץ — בחר אסימון שיכול לקפוץ!' : 'אין מהלכים לאסימון זה';
        set({ selected: pos, validMoves: [], message: msg }, false, 'damka/noMoves');
        return;
      }

      // Deselect if clicking the already-selected piece
      if (selected && selected.row === pos.row && selected.col === pos.col) {
        set({ selected: null, validMoves: [], message: '' }, false, 'damka/deselect');
        return;
      }

      set({ selected: pos, validMoves: pieceMoves, message: 'לאן לזוז?' }, false, 'damka/selectPiece');
    },
  }),
);
