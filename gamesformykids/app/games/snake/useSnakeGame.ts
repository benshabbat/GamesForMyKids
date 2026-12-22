'use client';

import { useEffect, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useGameProgressStore, useGameStore } from '@/lib/stores';
import { useSnakeStore } from './stores/useSnakeStore';
import { useGameCompletion } from '@/hooks/shared/progress';
import { finishRun } from '@/hooks/canvas';
import {
  EMOJIS, SPEEDS, COLS, ROWS,
  rnd, ptEq, placeFood,
  type SnakeRefs,
} from './snakeConstants';
import { useSnakeDraw } from './useSnakeDraw';
import { useSnakeInput } from './useSnakeInput';

export { W, H } from './snakeConstants';

export function useSnakeGame() {
  const { saveGameResultRef } = useGameCompletion('snake');

  const st = useRef<SnakeRefs>({
    phase: 'menu',
    waiting: false,
    moved: false,
    snake: [{ x: 10, y: 10 }],
    dir: 'R',
    nextDir: 'R',
    food: { x: 15, y: 10 },
    foodEmoji: '🍎',
    score: 0,
    level: 1,
    startTime: 0,
    timer: 0,
    raf: 0,
    animFrame: 0,
  });

  // ─── Game step ──────────────────────────────────────────────────────────────

  function scheduleStep() {
    const s = st.current;
    const speed = SPEEDS[Math.min(s.level - 1, SPEEDS.length - 1)];
    s.timer = setTimeout(step, speed);
  }

  function die() {
    const s = st.current;
    finishRun(s, saveGameResultRef, {
      score: s.score,
      level: s.level,
      onEnd: () => {
        useGameStore.getState().endGame();
        useGameProgressStore.getState().setGameActive(false);
        useSnakeStore.getState().setPhase('dead');
      },
    });
  }

  function step() {
    const s = st.current;
    if (s.phase !== 'playing') return;

    s.dir = s.nextDir;
    const head = s.snake[0]!;
    let nx = head.x, ny = head.y;
    if (s.dir === 'R') nx++;
    else if (s.dir === 'L') nx--;
    else if (s.dir === 'U') ny--;
    else ny++;

    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) { die(); return; }
    if (s.snake.some(p => ptEq(p, { x: nx, y: ny }))) { die(); return; }

    const newHead = { x: nx, y: ny };
    const ate = ptEq(newHead, s.food);
    const newSnake = [newHead, ...s.snake];
    if (!ate) newSnake.pop();

    s.snake = newSnake;
    s.moved = true;

    if (ate) {
      s.score += 10;
      s.level = Math.min(7, 1 + Math.floor(s.score / 50));
      s.food = placeFood(newSnake);
      s.foodEmoji = EMOJIS[rnd(EMOJIS.length)]!;
      useGameProgressStore.getState().updateProgress({ score: s.score, level: s.level });
      // endGame() records the high score from useGameStore's own score, so keep it in sync.
      useGameStore.getState().updateProgress(s.score, s.level);
    }

    scheduleStep();
  }

  // ─── Start ──────────────────────────────────────────────────────────────────

  const startGame = () => {
    const s = st.current;
    clearTimeout(s.timer as ReturnType<typeof setTimeout>);
    s.phase = 'playing';
    s.snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
    s.dir = 'R';
    s.nextDir = 'R';
    s.food = placeFood(s.snake);
    s.foodEmoji = EMOJIS[rnd(EMOJIS.length)]!;
    s.score = 0;
    s.level = 1;
    s.startTime = Date.now();
    s.waiting = true;
    s.moved = false;
    useGameProgressStore.getState().resetProgress();
    useGameProgressStore.getState().setGameActive(true);
    useGameStore.getState().startGame('snake');
    useSnakeStore.getState().setPhase('playing');
    // No scheduleStep() here: the first direction input starts the snake (onFirstMove).
  };

  const onFirstMove = () => {
    const s = st.current;
    // The clock starts at the first move — but a resume after a pause keeps the run's time.
    if (!s.moved) s.startTime = Date.now();
    scheduleStep();
  };

  // Hidden tab / app in the background: stop the snake where it is. The step timer keeps firing
  // there (about once a second), so it crawled into a wall and the child came back to game over.
  // It waits like at the start, and the next direction the child gives moves it on.
  useEffect(() => {
    const onVisibilityChange = () => {
      const s = st.current;
      if (!document.hidden || s.phase !== 'playing' || s.waiting) return;
      clearTimeout(s.timer as ReturnType<typeof setTimeout>);
      s.waiting = true;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // ─── Sub-hooks ───────────────────────────────────────────────────────────────

  const canvasRef = useSnakeDraw(st);
  const { handleTouchStart, handleTouchEnd, controlDir } = useSnakeInput(st, onFirstMove);

  // The Zustand stores outlive this component (client-side navigation) but `st` above
  // starts at phase 'menu' on every mount. Reset the store when leaving mid-game so a
  // returning player gets the menu instead of a 'playing' HUD with dead controls, and
  // so the abandoned run isn't left flagged as an active game for the next one.
  useEffect(() => () => {
    // Stop the step chain too, otherwise it keeps running and later calls die() (saving a result).
    const s = st.current;
    clearTimeout(s.timer as ReturnType<typeof setTimeout>);
    s.phase = 'menu';
    s.waiting = false;
    useSnakeStore.getState().setPhase('menu');
    useGameProgressStore.getState().setGameActive(false);
  }, []);

  // ─── Store selectors ─────────────────────────────────────────────────────────

  const phase = useSnakeStore((s) => s.phase);
  const { score, level } = useGameProgressStore(useShallow((s) => ({ score: s.score, level: s.level })));
  const best = useGameStore((s) => s.highScores['snake'] ?? 0);

  return { canvasRef, startGame, handleTouchStart, handleTouchEnd, controlDir, phase, score, level, best };
}
