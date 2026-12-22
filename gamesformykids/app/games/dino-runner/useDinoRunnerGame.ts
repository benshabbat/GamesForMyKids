'use client';

import { useCallback, useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useDinoRunnerStore } from './dinoRunnerStore';
import { createCanvasArcadeHook, finishRun } from '@/hooks/canvas';
import { useKeyboardControls } from '@/hooks/shared/game-controls';
import { getRandomItem } from '@/lib/utils';

export const W = 400;
export const H = 220;
const GROUND_Y = 160;
const DINO_X = 60;
const DINO_W = 40;
const DINO_H = 50;
const GRAVITY = 0.7;
const JUMP_V = -14;
const BASE_SPEED = 4;
/** A jump (~40 ticks in the air) clears an obstacle at any speed up to this; faster is unfair. */
const MAX_SPEED = 8;
/**
 * Ticks between obstacles. Counted in ticks (not pixels), so the pixel spacing grows with the
 * speed and there is always at least a jump's airtime plus a reaction margin between two obstacles.
 */
const MIN_OBSTACLE_GAP_TICKS = 60;
const OBSTACLE_GAP_RANGE_TICKS = 80;

import type { PhaseDead as Phase, Point as Cloud } from '@/lib/types';
interface Obstacle { x: number; w: number; h: number; emoji: string; }

const OBSTACLE_EMOJIS = ['🌵', '🪨', '🌴', '🌿', '🍄'];

const useDinoRunnerBase = createCanvasArcadeHook({
  gameType: 'dino-runner',
  width: W,
  height: H,
  initialState: () => ({
    phase: 'menu' as Phase,
    dinoY: GROUND_Y - DINO_H,
    dinoVY: 0,
    onGround: true,
    obstacles: [] as Obstacle[],
    clouds: [{ x: 100, y: 40 }, { x: 280, y: 25 }, { x: 360, y: 55 }] as Cloud[],
    score: 0,
    frame: 0,
    speed: BASE_SPEED,
    nextObstacle: 80,
    startTime: 0,
  }),
  draw: (ctx, s, _dt, saveRef) => {
    if (s.phase === 'playing') {
      s.frame++;
      s.score = Math.floor(s.frame / 6);
      s.speed = Math.min(MAX_SPEED, BASE_SPEED + Math.floor(s.score / 200) * 0.5);

      s.dinoVY += GRAVITY;
      s.dinoY += s.dinoVY;
      if (s.dinoY >= GROUND_Y - DINO_H) {
        s.dinoY = GROUND_Y - DINO_H;
        s.dinoVY = 0;
        s.onGround = true;
      }

      s.nextObstacle--;
      if (s.nextObstacle <= 0) {
        const w = 28 + Math.random() * 20;
        const h = 35 + Math.random() * 25;
        s.obstacles.push({
          x: W + 20,
          w,
          h,
          emoji: getRandomItem(OBSTACLE_EMOJIS)!,
        });
        s.nextObstacle = MIN_OBSTACLE_GAP_TICKS + Math.random() * OBSTACLE_GAP_RANGE_TICKS;
      }
      for (const o of s.obstacles) o.x -= s.speed;
      s.obstacles = s.obstacles.filter(o => o.x > -60);

      for (const c of s.clouds) {
        c.x -= s.speed * 0.3;
        if (c.x < -60) c.x = W + 60;
      }

      if (s.frame % 6 === 0) useDinoRunnerStore.getState().setScore(s.score);

      const margin = 8;
      for (const o of s.obstacles) {
        if (
          DINO_X + DINO_W - margin > o.x + margin &&
          DINO_X + margin < o.x + o.w - margin &&
          s.dinoY + DINO_H - margin > GROUND_Y - o.h + margin
        ) {
          finishRun(s, saveRef, { score: s.score, onEnd: () => useDinoRunnerStore.getState().setGameOver(s.score) });
          break;
        }
      }
    }

    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(200,230,255,0.6)';
    for (const c of s.clouds) {
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, 30, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(c.x + 18, c.y - 8, 20, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(c.x - 18, c.y - 4, 18, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#d97706';
    ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(0, GROUND_Y, W, 3);

    if (s.phase !== 'menu') {
      const s2 = s;
      ctx.font = `${DINO_W}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText('🦖', DINO_X + DINO_W / 2, s2.dinoY + DINO_H + 2);

      ctx.textBaseline = 'bottom';
      for (const o of s2.obstacles) {
        ctx.font = `${o.h}px serif`;
        ctx.fillText(o.emoji, o.x + o.w / 2, GROUND_Y + 4);
      }
    }

    ctx.fillStyle = '#555';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(`${s.score}`, W - 12, 10);
  },
});

export function useDinoRunnerGame() {
  const { st, canvasRef } = useDinoRunnerBase();

  // The store outlives this component (client-side navigation) but `st` restarts at 'menu' on
  // every mount. Without this, coming back showed the last run's game-over card, or — after
  // leaving mid-run — a 'playing' screen with no start button.
  useEffect(() => () => { useDinoRunnerStore.setState({ phase: 'menu' }); }, []);


  const jump = useCallback(() => {
    const s = st.current;
    if (s.phase === 'playing' && s.onGround) {
      s.dinoVY = JUMP_V;
      s.onGround = false;
    } else if (s.phase === 'menu') {
      s.phase = 'playing';
      s.dinoY = GROUND_Y - DINO_H;
      s.dinoVY = JUMP_V;
      s.onGround = false;
      s.obstacles = [];
      s.score = 0;
      s.frame = 0;
      s.speed = BASE_SPEED;
      s.nextObstacle = 80;
      s.startTime = Date.now();
      useDinoRunnerStore.getState().startGame();
    } else if (s.phase === 'dead') {
      s.phase = 'menu';
      useDinoRunnerStore.getState().resetToMenu();
    }
  }, [st]);


  useKeyboardControls({ ' ': jump, ArrowUp: jump });

  const handleTap = (e?: React.MouseEvent) => {
    // Primary pointer only (left mouse button / touch / pen contact), not right/middle clicks.
    if (e && e.button !== 0) return;
    e?.preventDefault();
    jump();
  };

  const { phase, score, best } = useDinoRunnerStore(useShallow(s => ({ phase: s.phase, score: s.score, best: s.best })));

  return { canvasRef, jump, handleTap, phase, score, best };
}
