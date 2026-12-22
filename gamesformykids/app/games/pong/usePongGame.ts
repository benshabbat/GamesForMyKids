'use client';

import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { usePongStore } from './pongStore';
import { createCanvasArcadeHook, finishRun, paddleBounceVelocity } from '@/hooks/canvas';
import { useHeldArrowSteering } from '@/hooks/shared/game-controls';
import { spawnParticles, updateParticles, type BaseParticle } from '@/lib/utils';
import type { PhaseResult as Phase } from '@/lib/types';

export const W = 360;
export const H = 560;
const PAD_W = 70;
const PAD_H = 12;
const BALL_R = 8;
const AI_SPEED = 2.4;
/** The computer only re-aims every few ticks, so it reacts a little late. */
const AI_REACT_TICKS = 8;
/** Max aiming error (px) on top of the ball position; re-rolled on every hit and serve. */
const AI_ERROR = 45;
const BALL_START_SPEED = 4;
/** Ball speed grows a little with every paddle hit, up to this cap. */
const BALL_HIT_SPEEDUP = 0.15;
const BALL_MAX_SPEED = 7;
const AI_PAD_Y = 30;
const PLAYER_PAD_Y = H - 45;

const rollAiError = () => (Math.random() * 2 - 1) * AI_ERROR;

const usePongBase = createCanvasArcadeHook({
  gameType: 'pong',
  width: W,
  height: H,
  initialState: () => ({
    phase: 'menu' as Phase,
    playerX: W / 2 - PAD_W / 2, aiX: W / 2 - PAD_W / 2,
    ballX: W / 2, ballY: H / 2, ballVX: 3, ballVY: 4,
    playerScore: 0, aiScore: 0, frame: 0, startTime: 0,
    aiTargetX: W / 2, aiError: 0,
    particles: [] as BaseParticle[],
  }),
  onPointerX: (s, x) => { s.playerX = Math.max(0, Math.min(W - PAD_W, x - PAD_W / 2)); },
  draw: (ctx, s, _dt, saveRef) => {
    s.frame++;

    function addParticles(x: number, y: number) {
      s.particles.push(...spawnParticles({ count: 8, x, y }));
    }

    function serveBall(direction: 1 | -1) {
      const spd = BALL_START_SPEED + Math.min(s.playerScore + s.aiScore, 8) * 0.2;
      const angle = (Math.random() - 0.5) * 1.0;
      s.ballX = W / 2; s.ballY = H / 2;
      s.ballVX = Math.sin(angle) * spd; s.ballVY = direction * Math.cos(angle) * spd;
      s.aiError = rollAiError();
    }

    if (s.phase === 'playing') {
      s.ballX += s.ballVX; s.ballY += s.ballVY;
      if (s.ballX - BALL_R <= 0) { s.ballX = BALL_R; s.ballVX = Math.abs(s.ballVX); addParticles(s.ballX, s.ballY); }
      if (s.ballX + BALL_R >= W) { s.ballX = W - BALL_R; s.ballVX = -Math.abs(s.ballVX); addParticles(s.ballX, s.ballY); }

      // AI: only reacts while the ball is coming towards it, re-aims every few ticks and
      // aims at the ball plus a random error — fast enough to be a rival, slow enough to beat.
      const aiCenter = s.aiX + PAD_W / 2;
      let aiGoal = W / 2;
      if (s.ballVY < 0) {
        if (s.frame % AI_REACT_TICKS === 0) s.aiTargetX = s.ballX + s.aiError;
        aiGoal = s.aiTargetX;
      }
      const aiStep = s.ballVY < 0 ? AI_SPEED : AI_SPEED / 2;
      if (aiCenter < aiGoal - 2) s.aiX = Math.min(W - PAD_W, s.aiX + aiStep);
      else if (aiCenter > aiGoal + 2) s.aiX = Math.max(0, s.aiX - aiStep);

      const currentSpeed = Math.hypot(s.ballVX, s.ballVY);
      const hitSpeed = Math.min(BALL_MAX_SPEED, currentSpeed + BALL_HIT_SPEEDUP);
      if (s.ballVY > 0 && s.ballY + BALL_R >= PLAYER_PAD_Y && s.ballY - BALL_R <= PLAYER_PAD_Y + PAD_H && s.ballX >= s.playerX && s.ballX <= s.playerX + PAD_W) {
        ({ vx: s.ballVX, vy: s.ballVY } = paddleBounceVelocity((s.ballX - s.playerX) / PAD_W - 0.5, hitSpeed, -1));
        s.aiError = rollAiError();
        addParticles(s.ballX, PLAYER_PAD_Y);
      }
      if (s.ballVY < 0 && s.ballY - BALL_R <= AI_PAD_Y + PAD_H && s.ballY + BALL_R >= AI_PAD_Y && s.ballX >= s.aiX && s.ballX <= s.aiX + PAD_W) {
        ({ vx: s.ballVX, vy: s.ballVY } = paddleBounceVelocity((s.ballX - s.aiX) / PAD_W - 0.5, hitSpeed, 1));
        addParticles(s.ballX, AI_PAD_Y + PAD_H);
      }

      if (s.ballY + BALL_R > H) {
        s.aiScore++;
        if (usePongStore.getState().aiScores(s.aiScore)) finishRun(s, saveRef, { score: s.playerScore, endPhase: 'result' });
        else serveBall(-1);
      } else if (s.ballY - BALL_R < 0) {
        s.playerScore++;
        if (usePongStore.getState().playerScores(s.playerScore)) finishRun(s, saveRef, { score: s.playerScore, endPhase: 'result' });
        else serveBall(1);
      }

      s.particles = updateParticles(s.particles, { gravity: 0.08, decay: 0.05 });
    }

    ctx.fillStyle = '#0F172A'; ctx.fillRect(0, 0, W, H);
    ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.textAlign = 'center'; ctx.font = 'bold 48px Arial'; ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.fillText(String(s.aiScore), W / 2, H / 2 - 15); ctx.fillText(String(s.playerScore), W / 2, H / 2 + 55);

    for (const p of s.particles) { ctx.globalAlpha = p.life; ctx.fillStyle = '#FCD34D'; ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;

    const aiGrad = ctx.createLinearGradient(s.aiX, 0, s.aiX + PAD_W, 0);
    aiGrad.addColorStop(0, '#F87171'); aiGrad.addColorStop(1, '#EF4444');
    ctx.fillStyle = aiGrad; ctx.beginPath(); ctx.roundRect(s.aiX, AI_PAD_Y, PAD_W, PAD_H, 6); ctx.fill();
    const plGrad = ctx.createLinearGradient(s.playerX, 0, s.playerX + PAD_W, 0);
    plGrad.addColorStop(0, '#34D399'); plGrad.addColorStop(1, '#10B981');
    ctx.fillStyle = plGrad; ctx.beginPath(); ctx.roundRect(s.playerX, PLAYER_PAD_Y, PAD_W, PAD_H, 6); ctx.fill();

    const glow = ctx.createRadialGradient(s.ballX, s.ballY, 0, s.ballX, s.ballY, BALL_R * 3);
    glow.addColorStop(0, 'rgba(255,255,255,0.5)'); glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(s.ballX, s.ballY, BALL_R * 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'white'; ctx.beginPath(); ctx.arc(s.ballX, s.ballY, BALL_R, 0, Math.PI * 2); ctx.fill();
  },
});

export function usePongGame() {
  const { st, canvasRef, handlers } = usePongBase();

  // The store outlives this component (client-side navigation) but `st` restarts at 'menu' on
  // every mount. Without this, coming back showed the last run's game-over card, or — after
  // leaving mid-run — a 'playing' screen with no start button.
  useEffect(() => () => { usePongStore.setState({ phase: 'menu' }); }, []);


  const startGame = () => {
    const s = st.current;
    s.phase = 'playing';
    s.playerX = W / 2 - PAD_W / 2; s.aiX = W / 2 - PAD_W / 2;
    s.ballX = W / 2; s.ballY = H / 2;
    const angle = (Math.random() - 0.5) * 1.2, spd = BALL_START_SPEED;
    s.ballVX = Math.sin(angle) * spd; s.ballVY = (Math.random() < 0.5 ? 1 : -1) * Math.cos(angle) * spd;
    s.playerScore = 0; s.aiScore = 0; s.frame = 0; s.particles = []; s.startTime = Date.now();
    s.aiTargetX = W / 2; s.aiError = rollAiError();
    usePongStore.getState().startGame();
  };

  const handleCanvasClick = () => {
    if (st.current.phase === 'menu') startGame();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => handlers.touchStart(e, handleCanvasClick);


  const movePaddle = (dx: number) => {
    const s = st.current;
    s.playerX = Math.max(0, Math.min(W - PAD_W, s.playerX + dx));
  };
  const steering = useHeldArrowSteering({ speed: 8, moveBy: movePaddle, canMove: () => st.current.phase === 'playing' });

  const { phase, playerScore, aiScore } = usePongStore(useShallow(s => ({ phase: s.phase, playerScore: s.playerScore, aiScore: s.aiScore })));

  return {
    canvasRef, startGame, handleMouseMove: handlers.onMouseMove, handleTouchMove: handlers.onTouchMove, handleTouchStart, handleCanvasClick,
    steering,
    phase, playerScore, aiScore,
  };
}
