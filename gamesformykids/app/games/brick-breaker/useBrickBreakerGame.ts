'use client';

import { useCallback, useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useBrickBreakerStore } from './brickBreakerStore';
import { createCanvasArcadeHook, finishRun, paddleBounceVelocity } from '@/hooks/canvas';
import { useHeldArrowSteering, useKeyboardControls } from '@/hooks/shared/game-controls';
import { spawnParticles, updateParticles, getRandomItem } from '@/lib/utils';
import {
  W, H, PAD_W, PAD_H, PAD_Y, BALL_R, ROW_COLORS, MAX_LEVEL, ballSpeedForLevel,
  type Phase, type BrickParticle,
} from './brickBreakerConstants';
import { makeBricks, brickRect, drawBrickBreakerScene } from './brickBreakerDraw';

export { W, H } from './brickBreakerConstants';

type BrickState = {
  phase: Phase;
  padX: number; ballX: number; ballY: number; ballVX: number; ballVY: number; launched: boolean;
  bricks: ReturnType<typeof makeBricks>; score: number; lives: number; level: number; frame: number;
  startTime: number; particles: BrickParticle[];
};

/** Sends the ball up at the level's speed, at a slight random angle. */
function launchVelocity(s: BrickState) {
  const spd = ballSpeedForLevel(s.level);
  s.ballVX = (Math.random() < 0.5 ? -1 : 1) * spd * 0.45;
  s.ballVY = -Math.sqrt(spd * spd - s.ballVX * s.ballVX);
}

/** (Re)starts a level; level 1 also resets score, lives and the run timer. */
function startLevel(s: BrickState, level: number) {
  s.phase = 'playing';
  s.padX = W / 2 - PAD_W / 2; s.ballX = W / 2; s.ballY = PAD_Y - BALL_R - 2;
  s.launched = false;
  s.bricks = makeBricks();
  if (level === 1) { s.startTime = Date.now(); s.score = 0; s.lives = 3; }
  s.level = level; s.particles = [];
  launchVelocity(s);
  useBrickBreakerStore.getState().startLevel({ score: s.score, lives: s.lives, level });
}

const useBrickBreakerBase = createCanvasArcadeHook({
  gameType: 'brick-breaker',
  width: W,
  height: H,
  initialState: (): BrickState => ({
    phase: 'menu',
    padX: W / 2 - PAD_W / 2,
    ballX: W / 2, ballY: PAD_Y - BALL_R - 2, ballVX: 3, ballVY: -4, launched: false,
    bricks: makeBricks(), score: 0, lives: 3, level: 1, frame: 0,
    startTime: 0,
    particles: [],
  }),
  onPointerX: (s, x) => { s.padX = Math.max(0, Math.min(W - PAD_W, x - PAD_W / 2)); },
  draw: (ctx, s, _dt, saveRef) => {    s.frame++;

    if (s.phase === 'playing') {
      if (!s.launched) { s.ballX = s.padX + PAD_W / 2; s.ballY = PAD_Y - BALL_R - 2; }
      else {
        s.ballX += s.ballVX; s.ballY += s.ballVY;
        if (s.ballX - BALL_R <= 0) { s.ballX = BALL_R; s.ballVX = Math.abs(s.ballVX); }
        if (s.ballX + BALL_R >= W) { s.ballX = W - BALL_R; s.ballVX = -Math.abs(s.ballVX); }
        if (s.ballY - BALL_R <= 0) { s.ballY = BALL_R; s.ballVY = Math.abs(s.ballVY); }
        if (s.ballVY > 0 && s.ballY + BALL_R >= PAD_Y && s.ballY + BALL_R <= PAD_Y + PAD_H && s.ballX >= s.padX && s.ballX <= s.padX + PAD_W) {
          // Constant speed per level: the angle follows the hit position, the speed never grows.
          ({ vx: s.ballVX, vy: s.ballVY } = paddleBounceVelocity((s.ballX - s.padX) / PAD_W - 0.5, ballSpeedForLevel(s.level), -1));
        }
        if (s.ballY + BALL_R > H) {
          s.lives--;
          s.launched = false; s.ballX = s.padX + PAD_W / 2; s.ballY = PAD_Y - BALL_R - 2;
          if (s.lives <= 0) {
            s.lives = 0;
            finishRun(s, saveRef, { score: s.score, level: s.level, onEnd: () => useBrickBreakerStore.getState().setGameOver(s.score, s.level) });
          } else { useBrickBreakerStore.getState().setLives(s.lives); }
        }
        for (let i = 0; i < s.bricks.length; i++) {
          if (!s.bricks[i]!.alive) continue;
          const { x, y, w, h } = brickRect(i);
          if (s.ballX + BALL_R > x && s.ballX - BALL_R < x + w && s.ballY + BALL_R > y && s.ballY - BALL_R < y + h) {
            s.bricks[i]!.alive = false; s.score += 10;
            const overlapLeft = s.ballX + BALL_R - x, overlapRight = x + w - (s.ballX - BALL_R);
            const overlapTop = s.ballY + BALL_R - y, overlapBottom = y + h - (s.ballY - BALL_R);
            if (Math.min(overlapLeft, overlapRight) < Math.min(overlapTop, overlapBottom)) s.ballVX *= -1; else s.ballVY *= -1;
            const colors = ROW_COLORS[s.bricks[i]!.row]!;
            s.particles.push(...spawnParticles<BrickParticle>({
              count: 6, x: x + w / 2, y: y + h / 2, speed: 5,
              extra: () => ({ color: getRandomItem(colors) }),
            }));
            useBrickBreakerStore.getState().setScore(s.score);
            break; // one brick per tick, otherwise two overlapping bricks flip the ball twice
          }
        }
        if (s.bricks.every(b => !b.alive)) {
          const nextLevel = s.level + 1;
          if (nextLevel > MAX_LEVEL) {
            finishRun(s, saveRef, { score: s.score, level: s.level, endPhase: 'won', onEnd: () => useBrickBreakerStore.getState().setWon(s.score, s.lives, s.level) });
          } else { startLevel(s, nextLevel); }
        }
      }
      s.particles = updateParticles(s.particles, { gravity: 0.15, decay: 0.04 });
    }

    drawBrickBreakerScene(ctx, {
      bricks: s.bricks,
      particles: s.particles,
      ballX: s.ballX,
      ballY: s.ballY,
      padX: s.padX,
      phase: s.phase,
      launched: s.launched,
    });
  },
});

export function useBrickBreakerGame() {
  const { st, canvasRef, handlers } = useBrickBreakerBase();

  // The store outlives this component (client-side navigation) but `st` restarts at 'menu' on
  // every mount. Without this, coming back showed the last run's game-over card, or — after
  // leaving mid-run — a 'playing' screen with no start button.
  useEffect(() => () => { useBrickBreakerStore.setState({ phase: 'menu' }); }, []);


  const startGame = useCallback((level = 1) => startLevel(st.current, level), [st]);

  const handleClick = useCallback(() => {
    const s = st.current;
    if (s.phase === 'playing' && !s.launched) { launchVelocity(s); s.launched = true; }
    else if (s.phase === 'menu') { startGame(1); }
  }, [startGame, st]);

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => handlers.touchStart(e, handleClick);

  const movePaddle = (dx: number) => {
    const s = st.current;
    s.padX = Math.max(0, Math.min(W - PAD_W, s.padX + dx));
  };

  const steering = useHeldArrowSteering({ speed: 8, moveBy: movePaddle, canMove: () => st.current.phase === 'playing' });
  useKeyboardControls({ ' ': handleClick });

  const { phase, score, best, lives, level } = useBrickBreakerStore(useShallow(s => ({ phase: s.phase, score: s.score, best: s.best, lives: s.lives, level: s.level })));

  return { canvasRef, startGame, handleMouseMove: handlers.onMouseMove, handleTouchMove: handlers.onTouchMove, handleTouchStart, handleClick, steering, phase, score, best, lives, level };
}
