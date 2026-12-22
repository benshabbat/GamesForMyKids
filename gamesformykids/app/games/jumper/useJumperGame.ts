'use client';

import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useJumperStore } from './jumperStore';
import { createCanvasArcadeHook } from '@/hooks/canvas';
import { useHeldKeyControls } from '@/hooks/shared/game-controls';
import {
  W, H, GRAVITY, JUMP_VY, PLAT_H, PLAYER_R, PLAT_GAP, INIT_PLATS,
  type JumperState,
} from './jumperConstants';
import { makePlatform, generateInitial, drawJumperScene } from './jumperDraw';

export { W, H } from './jumperConstants';

const useJumperBase = createCanvasArcadeHook({
  gameType: 'jumper',
  width: W,
  height: H,
  initialState: (): JumperState => ({
    phase: 'menu',
    px: W / 2, py: H - 100,
    pvx: 0, pvy: 0,
    camY: 0,
    maxCamY: 0,
    platforms: generateInitial(),
    score: 0, best: 0,
    frame: 0,
    leftDown: false, rightDown: false,
    nextPlatY: H - 60 - INIT_PLATS * (PLAT_GAP * 0.75),
    startTime: 0,
  }),
  draw: (ctx, s, _dt, saveRef) => {    s.frame++;

    if (s.phase === 'playing') {
      const HSPEED = 4.5;
      if (s.leftDown)  s.pvx = Math.max(s.pvx - 0.8, -HSPEED);
      if (s.rightDown) s.pvx = Math.min(s.pvx + 0.8, HSPEED);
      if (!s.leftDown && !s.rightDown) s.pvx *= 0.85;

      s.pvy += GRAVITY;
      s.py += s.pvy;
      s.px += s.pvx;

      if (s.px < -PLAYER_R)    s.px = W + PLAYER_R;
      if (s.px > W + PLAYER_R) s.px = -PLAYER_R;

      if (s.pvy > 0) {
        for (const p of s.platforms) {
          const screenY = p.y + s.camY;
          if (
            s.py + PLAYER_R >= screenY &&
            s.py + PLAYER_R <= screenY + PLAT_H + Math.abs(s.pvy) + 2 &&
            s.px + PLAYER_R * 0.7 > p.x &&
            s.px - PLAYER_R * 0.7 < p.x + p.w
          ) {
            s.pvy = JUMP_VY;
            s.py = screenY - PLAYER_R;
          }
        }
      }

      const playerScreenY = s.py;
      if (playerScreenY < H * 0.45) {
        const shift = H * 0.45 - playerScreenY;
        s.camY += shift;
        s.py += shift;
      }

      s.score = Math.floor(s.camY / 10);
      if (s.camY > s.maxCamY) {
        s.maxCamY = s.camY;
        if (s.frame % 10 === 0) useJumperStore.getState().setScore(s.score);
      }

      while (s.nextPlatY > -(s.camY) - H) {
        s.platforms.push(makePlatform(s.nextPlatY));
        s.nextPlatY -= PLAT_GAP * (0.6 + Math.random() * 0.5);
      }
      s.platforms = s.platforms.filter(p => p.y + s.camY < H + 50);

      if (s.py > H + 60) {
        s.phase = 'dead';
        const elapsed = Math.round((Date.now() - s.startTime) / 1000);
        saveRef.current({ score: s.score, level: 1, durationSeconds: elapsed });
        useJumperStore.getState().endGame(s.score);
      }
    }

    drawJumperScene(ctx, s);
  },
});

export function useJumperGame() {
  const { st, canvasRef } = useJumperBase();

  // The store outlives this component (client-side navigation) but `st` restarts at 'menu' on
  // every mount. Without this, coming back showed the last run's game-over card, or — after
  // leaving mid-run — a 'playing' screen with no start button.
  useEffect(() => () => { useJumperStore.setState({ phase: 'menu' }); }, []);


  const startGame = () => {
    const s = st.current;
    s.phase = 'playing';
    s.px = W / 2; s.py = H - 100;
    s.pvx = 0; s.pvy = JUMP_VY;
    // The on-screen arrows unmount when the player dies, so a button held at that moment never
    // sees its pointerup — clear the held state or the new run starts drifting.
    s.leftDown = false; s.rightDown = false;
    s.camY = 0; s.maxCamY = 0;
    s.score = 0; s.frame = 0;
    s.platforms = generateInitial();
    s.nextPlatY = H - 60 - INIT_PLATS * (PLAT_GAP * 0.75);
    s.startTime = Date.now();
    useJumperStore.getState().startPlaying();
  };

  const handleCanvasClick = () => {
    if (st.current.phase === 'menu') startGame();
  };

  const pressLeft = () => { st.current.leftDown = true; };
  const releaseLeft = () => { st.current.leftDown = false; };
  const pressRight = () => { st.current.rightDown = true; };
  const releaseRight = () => { st.current.rightDown = false; };


  useHeldKeyControls({
    ArrowLeft: { onDown: pressLeft, onUp: releaseLeft },
    a: { onDown: pressLeft, onUp: releaseLeft },
    ArrowRight: { onDown: pressRight, onUp: releaseRight },
    d: { onDown: pressRight, onUp: releaseRight },
  });

  // Steer toward the touched half. Used on touchstart too, so a plain tap (no movement) steers.
  const steerFromTouch = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const tx = (touch.clientX - rect.left) * (W / rect.width);
    const s = st.current;
    if (s.phase !== 'playing') return;
    if (tx < W / 2) { s.leftDown = true; s.rightDown = false; }
    else             { s.rightDown = true; s.leftDown = false; }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => steerFromTouch(e);

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    steerFromTouch(e);
  };

  const handleTouchEnd = () => {
    st.current.leftDown = false;
    st.current.rightDown = false;
  };

  const { phase, score, best } = useJumperStore(useShallow(s => ({ phase: s.phase, score: s.score, best: s.best })));

  return { canvasRef, startGame, handleTouchStart, handleTouchMove, handleTouchEnd, handleCanvasClick, pressLeft, releaseLeft, pressRight, releaseRight, phase, score, best };
}
