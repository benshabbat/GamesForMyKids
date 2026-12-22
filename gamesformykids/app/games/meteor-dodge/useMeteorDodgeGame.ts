'use client';

import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useMeteorDodgeStore } from './meteorDodgeStore';
import { createCanvasArcadeHook, finishRun } from '@/hooks/canvas';
import { useHeldArrowSteering } from '@/hooks/shared/game-controls';
import { getRandomItem } from '@/lib/utils';
import { STAR_BONUS, distanceScore, totalScore } from './meteorDodgeScoring';

export const W = 360;
export const H = 560;
const PLAYER_R = 18;
const PLAYER_Y = H - 70;
const METEOR_EMOJIS = ['☄️', '🪨', '💫', '⚡'];
const STAR_EMOJIS = ['⭐', '🌟', '💎'];
/** Meteor speed multiplier never goes above this, however long the run lasts. */
const MAX_DIFFICULTY = 2.2;
/** Fewest ticks between two meteors — at max difficulty the player can still slip through. */
const MIN_METEOR_GAP = 22;

import type { PhaseDead as Phase } from '@/lib/types';
interface Meteor { id: number; x: number; y: number; r: number; speed: number; emoji: string; spin: number; angle: number; }
interface StarPick { id: number; x: number; y: number; vy: number; emoji: string; }

let uid = 0;

const useMeteorDodgeBase = createCanvasArcadeHook({
  gameType: 'meteor-dodge',
  width: W,
  height: H,
  initialState: () => ({
    phase: 'menu' as Phase,
    playerX: W / 2,
    meteors: [] as Meteor[], stars: [] as StarPick[],
    score: 0, bonus: 0, best: 0, frame: 0, nextMeteor: 50, nextStar: 120,
    bgStars: Array.from({ length: 50 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.5 + Math.random() * 1.5, twinkle: Math.random() * Math.PI * 2 })),
    startTime: 0,
  }),
  onPointerX: (s, x) => { s.playerX = Math.max(PLAYER_R, Math.min(W - PLAYER_R, x)); },
  draw: (ctx, s, _dt, saveRef) => {
    if (s.phase === 'playing') {
      s.frame++;
      const distance = distanceScore(s.frame);
      s.score = totalScore(s.frame, s.bonus);

      // Difficulty follows survival time only — collecting stars must not make the game harder.
      const difficulty = Math.min(MAX_DIFFICULTY, 1 + Math.floor(distance / 100) * 0.3);
      s.nextMeteor--;
      if (s.nextMeteor <= 0) {
        const r = 14 + Math.random() * 20;
        s.meteors.push({ id: uid++, x: r + Math.random() * (W - r * 2), y: -r, r, speed: (1.8 + Math.random() * 2) * difficulty, emoji: getRandomItem(METEOR_EMOJIS)!, spin: (Math.random() - 0.5) * 0.1, angle: 0 });
        s.nextMeteor = Math.max(MIN_METEOR_GAP, Math.floor((50 - distance / 20)));
      }
      s.nextStar--;
      if (s.nextStar <= 0) {
        s.stars.push({ id: uid++, x: 20 + Math.random() * (W - 40), y: -20, vy: 1.5 + Math.random(), emoji: getRandomItem(STAR_EMOJIS)! });
        s.nextStar = 100 + Math.random() * 100;
      }

      for (const m of s.meteors) { m.y += m.speed; m.angle += m.spin; }
      s.meteors = s.meteors.filter(m => m.y - m.r < H + 10);
      for (const st2 of s.stars) st2.y += st2.vy;
      s.stars = s.stars.filter(st2 => st2.y < H + 20);

      s.stars = s.stars.filter(st2 => {
        const dx = st2.x - s.playerX, dy = st2.y - PLAYER_Y;
        if (Math.sqrt(dx * dx + dy * dy) < PLAYER_R + 16) { s.bonus += STAR_BONUS; s.score = totalScore(s.frame, s.bonus); useMeteorDodgeStore.getState().setScore(s.score); return false; }
        return true;
      });

      for (const m of s.meteors) {
        const dx = m.x - s.playerX, dy = m.y - PLAYER_Y;
        if (Math.sqrt(dx * dx + dy * dy) < PLAYER_R + m.r - 8) {
          finishRun(s, saveRef, { score: s.score, onEnd: () => useMeteorDodgeStore.getState().endGame(s.score) });
          break;
        }
      }

      if (s.frame % 8 === 0 && useMeteorDodgeStore.getState().phase === 'playing') useMeteorDodgeStore.getState().setScore(s.score);
    }

    ctx.fillStyle = '#030712'; ctx.fillRect(0, 0, W, H);
    const curr = s;
    for (const star of curr.bgStars) {
      const alpha = 0.3 + Math.sin(curr.frame * 0.02 + star.twinkle) * 0.3;
      ctx.beginPath(); ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,230,${alpha})`; ctx.fill();
    }

    const neb = ctx.createRadialGradient(W * 0.7, H * 0.3, 0, W * 0.7, H * 0.3, 180);
    neb.addColorStop(0, 'rgba(99,0,150,0.08)'); neb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = neb; ctx.fillRect(0, 0, W, H);

    ctx.font = '28px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const st2 of curr.stars) {
      const glow = ctx.createRadialGradient(st2.x, st2.y, 0, st2.x, st2.y, 22);
      glow.addColorStop(0, 'rgba(255,220,0,0.4)'); glow.addColorStop(1, 'rgba(255,220,0,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(st2.x, st2.y, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillText(st2.emoji, st2.x, st2.y);
    }

    for (const m of curr.meteors) {
      ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.angle);
      ctx.font = `${m.r * 1.8}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(m.emoji, 0, 0); ctx.restore();
    }

    const glow = ctx.createRadialGradient(curr.playerX, PLAYER_Y, 0, curr.playerX, PLAYER_Y, PLAYER_R * 2);
    glow.addColorStop(0, 'rgba(200,150,255,0.5)'); glow.addColorStop(1, 'rgba(150,50,255,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(curr.playerX, PLAYER_Y, PLAYER_R * 2, 0, Math.PI * 2); ctx.fill();
    ctx.font = `${PLAYER_R * 2}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🚀', curr.playerX, PLAYER_Y);

    ctx.font = 'bold 20px Arial'; ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.textAlign = 'right';
    ctx.fillText(`${curr.score}`, W - 12, 28);
  },
});

export function useMeteorDodgeGame() {
  const { st, canvasRef, handlers } = useMeteorDodgeBase();

  // The store outlives this component (client-side navigation) but `st` restarts at 'menu' on
  // every mount. Without this, coming back showed the last run's game-over card, or — after
  // leaving mid-run — a 'playing' screen with no start button.
  useEffect(() => () => { useMeteorDodgeStore.setState({ phase: 'menu' }); }, []);



  const startGame = () => {
    const s = st.current;
    s.phase = 'playing'; s.playerX = W / 2; s.meteors = []; s.stars = [];
    s.score = 0; s.bonus = 0; s.frame = 0; s.nextMeteor = 50; s.nextStar = 120;
    s.startTime = Date.now();
    useMeteorDodgeStore.getState().startPlaying();
  };

  const handleCanvasClick = () => {
    if (st.current.phase === 'menu') startGame();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => handlers.touchStart(e, handleCanvasClick);


  const movePlayer = (dx: number) => {
    const s = st.current;
    s.playerX = Math.max(PLAYER_R, Math.min(W - PLAYER_R, s.playerX + dx));
  };
  const steering = useHeldArrowSteering({ speed: 7, moveBy: movePlayer, canMove: () => st.current.phase === 'playing' });

  const { phase, score, best } = useMeteorDodgeStore(useShallow(s => ({ phase: s.phase, score: s.score, best: s.best })));

  return { canvasRef, startGame, handleMouseMove: handlers.onMouseMove, handleTouchMove: handlers.onTouchMove, handleCanvasClick, handleTouchStart, steering, phase, score, best };
}
