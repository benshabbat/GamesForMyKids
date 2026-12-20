import { makeStore } from '@/lib/stores/createStore';
import { Board, Piece, Position, TetrisGameState } from '../types';
import {
  EMPTY_BOARD,
  getRandomPiece,
  rotatePiece,
} from '../constants';
import { checkValidPosition, mergePiece, findFullLines, removeLines } from '../boardLogic';

// Rows finish their clear-flash animation before the board actually shifts down.
const LINE_CLEAR_ANIMATION_MS = 350;
// Simple wall-kick offsets tried in order when a rotation is blocked near an edge.
const WALL_KICK_OFFSETS = [0, 1, -1, 2, -2];

// ── State & Actions types ──────────────────────────────────────────────────────

interface TetrisActions {
  setLoaded: () => void;
  startNewGame: () => void;
  movePiece: (dx: number, dy: number) => void;
  handleRotate: () => void;
  togglePause: () => void;
  goToStartScreen: () => void;
  getBoardWithCurrentPiece: () => Board;
}

const INITIAL_STATE: TetrisGameState = {
  board: EMPTY_BOARD,
  currentPiece: null,
  position: { x: 4, y: 0 },
  score: 0,
  level: 1,
  phase: 'loading',
  nextPiece: null,
  linesCleared: 0,
  clearingRows: [],
};

// ── Store ──────────────────────────────────────────────────────────────────────

export const useTetrisStore = makeStore<TetrisGameState & TetrisActions>('TetrisStore', (set, get) => {
  // Locks `piece` at `pos` into the board, then either advances immediately
  // (no lines cleared) or plays a brief flash on the full rows before
  // actually removing them and advancing.
  function lockPiece(piece: Piece, pos: Position) {
    const { board, score, level, linesCleared } = get();
    const merged = mergePiece(piece, pos, board);
    const linesToClear = findFullLines(merged);

    if (linesToClear.length === 0) {
      advanceToNextPiece(merged, score, level, linesCleared);
      return;
    }

    set({ board: merged, clearingRows: linesToClear, currentPiece: null });

    setTimeout(() => {
      // While paused the clear stays frozen; togglePause finishes it on resume.
      if (get().phase !== 'playing') return;
      completeLineClear(linesToClear);
    }, LINE_CLEAR_ANIMATION_MS);
  }

  // Removes the flashing `rows` from the (already merged) board and advances.
  // Ignores stale calls — the game was reset, or this clear already finished.
  function completeLineClear(rows: number[]) {
    const { board, clearingRows, score, level, linesCleared } = get();
    if (clearingRows !== rows) return;

    const clearedBoard = removeLines(board, rows);
    const newScore = score + rows.length * 100 * level;
    const newLevel = Math.floor(newScore / 1000) + 1;
    advanceToNextPiece(clearedBoard, newScore, newLevel, linesCleared + rows.length);
  }

  function advanceToNextPiece(board: Board, score: number, level: number, linesCleared: number) {
    const { nextPiece } = get();
    const startPos = { x: 4, y: 0 };

    if (nextPiece && checkValidPosition(nextPiece, startPos, board)) {
      set({
        board,
        currentPiece: nextPiece,
        nextPiece: getRandomPiece(),
        position: startPos,
        score,
        level,
        linesCleared,
        clearingRows: [],
      });
    } else {
      set({
        board,
        phase: 'gameover',
        score,
        level,
        linesCleared,
        clearingRows: [],
      });
    }
  }

  return {
    ...INITIAL_STATE,

    setLoaded: () => set({ phase: 'menu' }),

    startNewGame: () => {
      set({
        board: EMPTY_BOARD,
        currentPiece: getRandomPiece(),
        position: { x: 4, y: 0 },
        score: 0,
        level: 1,
        phase: 'playing',
        nextPiece: getRandomPiece(),
        linesCleared: 0,
        clearingRows: [],
      });
    },

    movePiece: (dx, dy) => {
      const { currentPiece, phase, position, board, clearingRows } = get();
      if (!currentPiece || phase !== 'playing' || clearingRows.length > 0) return;

      const newPos = { x: position.x + dx, y: position.y + dy };

      if (checkValidPosition(currentPiece, newPos, board)) {
        set({ position: newPos });
        return;
      }

      if (dy > 0) {
        lockPiece(currentPiece, position);
      }
    },

    handleRotate: () => {
      const { currentPiece, phase, position, board, clearingRows } = get();
      if (!currentPiece || phase !== 'playing' || clearingRows.length > 0) return;

      const rotated = rotatePiece(currentPiece);
      for (const dx of WALL_KICK_OFFSETS) {
        const kicked = { x: position.x + dx, y: position.y };
        if (checkValidPosition(rotated, kicked, board)) {
          set({ currentPiece: rotated, position: kicked });
          return;
        }
      }
    },

    togglePause: () => {
      const { phase, clearingRows } = get();
      if (phase === 'playing') {
        set({ phase: 'paused' });
      } else if (phase === 'paused') {
        set({ phase: 'playing' });
        // A line clear interrupted by the pause would otherwise never finish
        // (no current piece, so nothing moves) and the game would freeze.
        if (clearingRows.length > 0) completeLineClear(clearingRows);
      }
    },

    goToStartScreen: () => set({ phase: 'menu' }),

    getBoardWithCurrentPiece: () => {
      const { board, currentPiece, position } = get();
      let displayBoard = board.map(row => [...row]);
      if (currentPiece && checkValidPosition(currentPiece, position, board)) {
        displayBoard = mergePiece(currentPiece, position, displayBoard);
      }
      return displayBoard;
    },
  };
});
