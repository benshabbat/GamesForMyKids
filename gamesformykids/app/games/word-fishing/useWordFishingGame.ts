'use client';
import { useState, useRef, useCallback } from 'react';
import { useRefState } from '@/hooks/shared/useRefState';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { useCanvasLoop } from '@/hooks/canvas/useCanvasLoop';
import { useCanvasAttach } from '@/hooks/canvas/useCanvasAttach';
import { FISHING_WAVES, type FishingWave } from './wordFishingData';
import { shuffle } from '@/lib/utils/game/cardUtils';

export const MAX_LIVES = 3;
/** A round plays a random subset of the waves; all of them was too long for young children. */
const WAVES_PER_GAME = 10;
const FISH_RADIUS = 48;
const MIN_SPEED = 0.045;
const MAX_SPEED = 0.10;

type Fish = {
  id: number; x: number; y: number; vx: number; vy: number;
  label: string; emoji: string; isTarget: boolean;
  wobble: number; wobbleDir: number; color: string;
  /** Tapped and wrong: drawn greyed out and no longer tappable. */
  disabled: boolean;
};

const FISH_COLORS = ['#0ea5e9', '#8b5cf6', '#f97316', '#10b981', '#f43f5e'];
const TOP_MARGIN = 60;
const BOTTOM_MARGIN = 20;
const MIN_FISH_GAP = FISH_RADIUS * 2.3;
const LABEL_FONT_PX = 20;

function randomPosition(W: number, H: number) {
  const minX = FISH_RADIUS; const maxX = Math.max(minX, W - FISH_RADIUS);
  const minY = FISH_RADIUS + TOP_MARGIN; const maxY = Math.max(minY, H - FISH_RADIUS - BOTTOM_MARGIN);
  return { x: minX + Math.random() * (maxX - minX), y: minY + Math.random() * (maxY - minY) };
}

/** Random positions that keep at least MIN_FISH_GAP between fish (best effort on small screens). */
function pickPositions(count: number, W: number, H: number) {
  const placed: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < count; i++) {
    let best = randomPosition(W, H);
    let bestGap = -1;
    for (let attempt = 0; attempt < 40; attempt++) {
      const c = randomPosition(W, H);
      const gap = placed.length === 0 ? Infinity : Math.min(...placed.map(p => Math.hypot(p.x - c.x, p.y - c.y)));
      if (gap > bestGap) { best = c; bestGap = gap; }
      if (gap >= MIN_FISH_GAP) break;
    }
    placed.push(best);
  }
  return placed;
}

function spawnFish(wave: FishingWave, W: number, H: number): Fish[] {
  const items = shuffle([wave.target, ...wave.distractors]);
  const positions = pickPositions(items.length, W, H);
  return items.map((item, i) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED);
    const pos = positions[i] ?? { x: W / 2, y: H / 2 };
    return {
      id: i,
      x: pos.x, y: pos.y,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      label: item.label, emoji: item.emoji,
      isTarget: item.label === wave.target.label,
      wobble: Math.random() * Math.PI * 2,
      wobbleDir: Math.random() > 0.5 ? 1 : -1,
      color: FISH_COLORS[i % FISH_COLORS.length] ?? '#0ea5e9',
      disabled: false,
    };
  });
}

export function useWordFishingGame() {
  const [phase, setPhase, phaseRef] = useRefState<'menu' | 'playing' | 'result'>('menu');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [question, setQuestion] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [wave, setWave] = useState(0);
  const [mistakes, setMistakes] = useState(0);

  const fishRef = useRef<Fish[]>([]);
  const wavesRef = useRef<FishingWave[]>([]);
  const waveIdxRef = useRef(0);
  const livesRef = useRef(MAX_LIVES);
  const scoreRef = useRef(0);
  const feedbackTimerRef = useRef(0);
  const canvasSize = useRef({ w: 1, h: 1 });

  const startGame = useCallback(() => {
    const shuffled = shuffle(FISHING_WAVES).slice(0, WAVES_PER_GAME);
    wavesRef.current = shuffled;
    waveIdxRef.current = 0;
    livesRef.current = MAX_LIVES;
    scoreRef.current = 0;
    fishRef.current = [];
    feedbackTimerRef.current = 0;
    setScore(0); setLives(MAX_LIVES); setWave(0); setMistakes(0); setFeedback(null);
    setQuestion(shuffled[0]?.question ?? '');
    setPhase('playing');
  }, [setPhase]);

  const loadWave = useCallback((idx: number, W: number, H: number) => {
    const w = wavesRef.current[idx];
    if (!w) return;
    fishRef.current = spawnFish(w, W, H);
    setQuestion(w.question); setWave(idx);
  }, []);

  const handleCatch = useCallback((fish: Fish) => {
    if (phaseRef.current !== 'playing') return;
    if (fish.isTarget) {
      scoreRef.current += 1; setScore(scoreRef.current);
      setFeedback({ text: `✅ כל הכבוד! ${fish.emoji} ${fish.label}!`, ok: true });
      feedbackTimerRef.current = 1200;
      const nextIdx = waveIdxRef.current + 1;
      if (nextIdx >= wavesRef.current.length) { setPhase('result'); return; }
      waveIdxRef.current = nextIdx;
      const { w, h } = canvasSize.current;
      loadWave(nextIdx, w, h);
    } else {
      fish.disabled = true;
      setMistakes(m => m + 1);
      livesRef.current -= 1; setLives(livesRef.current);
      setFeedback({ text: `❌ ${fish.emoji} ${fish.label} — זה לא הנכון!`, ok: false });
      feedbackTimerRef.current = 1000;
      if (livesRef.current <= 0) setPhase('result');
    }
  }, [loadWave, setPhase, phaseRef]);

  const canvasRef = useCanvasLoop(useCallback((ctx: CanvasRenderingContext2D, dt: number) => {
    if (phaseRef.current !== 'playing') return;
    const canvas = ctx.canvas;
    const W = canvas.width; const H = canvas.height;
    canvasSize.current = { w: W, h: H };

    if (fishRef.current.length === 0) loadWave(waveIdxRef.current, W, H);
    if (feedbackTimerRef.current > 0) {
      feedbackTimerRef.current -= dt;
      if (feedbackTimerRef.current <= 0) setFeedback(null);
    }

    for (const fish of fishRef.current) {
      fish.x += fish.vx * dt; fish.y += fish.vy * dt;
      fish.wobble += fish.wobbleDir * 0.002 * dt;
      if (fish.x < FISH_RADIUS) { fish.x = FISH_RADIUS; fish.vx = Math.abs(fish.vx); }
      if (fish.x > W - FISH_RADIUS) { fish.x = W - FISH_RADIUS; fish.vx = -Math.abs(fish.vx); }
      if (fish.y < FISH_RADIUS + TOP_MARGIN) { fish.y = FISH_RADIUS + TOP_MARGIN; fish.vy = Math.abs(fish.vy); }
      if (fish.y > H - FISH_RADIUS - BOTTOM_MARGIN) { fish.y = H - FISH_RADIUS - BOTTOM_MARGIN; fish.vy = -Math.abs(fish.vy); }
    }

    const ocean = ctx.createLinearGradient(0, 0, 0, H);
    ocean.addColorStop(0, '#0c4a6e'); ocean.addColorStop(0.5, '#0369a1'); ocean.addColorStop(1, '#075985');
    ctx.fillStyle = ocean; ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    for (let i = 0; i < 20; i++) {
      const bx = ((i * 97 + 50) % W); const by = ((i * 83 + 30) % H);
      ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 4), 0, Math.PI * 2); ctx.fill();
    }

    ctx.fillStyle = '#92400e'; ctx.fillRect(0, H - 18, W, 18);
    ctx.fillStyle = '#a16207'; ctx.fillRect(0, H - 22, W, 8);

    for (const fish of fishRef.current) {
      ctx.save(); ctx.translate(fish.x, fish.y); ctx.rotate(Math.sin(fish.wobble) * 0.15);
      const fishColor = fish.disabled ? '#64748b' : fish.color;
      ctx.globalAlpha = fish.disabled ? 0.45 : 1;
      ctx.shadowColor = fishColor; ctx.shadowBlur = fish.disabled ? 0 : 15;
      ctx.beginPath(); ctx.ellipse(0, 0, FISH_RADIUS, FISH_RADIUS * 0.7, 0, 0, Math.PI * 2);
      ctx.fillStyle = fishColor; ctx.fill(); ctx.shadowBlur = 0;
      const tailX = fish.vx > 0 ? -FISH_RADIUS - 12 : FISH_RADIUS + 12;
      ctx.beginPath();
      ctx.moveTo(tailX, 0);
      ctx.lineTo(tailX + (fish.vx > 0 ? -14 : 14), -14);
      ctx.lineTo(tailX + (fish.vx > 0 ? -14 : 14), 14);
      ctx.closePath(); ctx.fillStyle = fishColor; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, 0, FISH_RADIUS, FISH_RADIUS * 0.7, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.font = `${24}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(fish.emoji, 0, -6);
      ctx.font = `bold ${LABEL_FONT_PX}px Arial, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(3,32,64,0.85)'; ctx.lineJoin = 'round';
      ctx.strokeText(fish.label, 0, FISH_RADIUS * 0.7 + 4);
      ctx.fillStyle = '#fff';
      ctx.fillText(fish.label, 0, FISH_RADIUS * 0.7 + 4);
      ctx.restore();
    }
  }, [loadWave, phaseRef]));

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phaseRef.current !== 'playing') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = e.currentTarget.width / rect.width;
    const scaleY = e.currentTarget.height / rect.height;
    const px = (e.clientX - rect.left) * scaleX;
    const py = (e.clientY - rect.top) * scaleY;
    // Topmost fish (drawn last) wins, and fish already tapped wrong can't be tapped again.
    for (let i = fishRef.current.length - 1; i >= 0; i--) {
      const fish = fishRef.current[i]!;
      if (fish.disabled) continue;
      const dx = px - fish.x; const dy = py - fish.y;
      if (Math.sqrt(dx * dx + dy * dy) < FISH_RADIUS + 10) { handleCatch(fish); return; }
    }
  }, [handleCatch, phaseRef]);

  useCanvasAttach(canvasRef, (canvas) => {
    const resize = () => {
      const { w: oldW, h: oldH } = canvasSize.current;
      canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
      // Keep the current wave: only rescale and clamp fish positions to the new size.
      if (fishRef.current.length > 0 && oldW > 1 && oldH > 1 && canvas.width > 0 && canvas.height > 0) {
        const kx = canvas.width / oldW; const ky = canvas.height / oldH;
        for (const fish of fishRef.current) {
          fish.x = Math.min(Math.max(fish.x * kx, FISH_RADIUS), Math.max(FISH_RADIUS, canvas.width - FISH_RADIUS));
          fish.y = Math.min(Math.max(fish.y * ky, FISH_RADIUS + TOP_MARGIN), Math.max(FISH_RADIUS + TOP_MARGIN, canvas.height - FISH_RADIUS - BOTTOM_MARGIN));
        }
      }
      canvasSize.current = { w: canvas.width, h: canvas.height };
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  });

  const totalWaves = Math.min(WAVES_PER_GAME, FISHING_WAVES.length);

  const { saveGameResultRef } = useGameCompletion('word-fishing');
  usePhaseGameCompletion(phase, saveGameResultRef, () => ({ score: scoreRef.current, level: 1 }));

  return {
    phase, score, lives, question, feedback, wave, mistakes,
    totalWaves,
    canvasRef, startGame, handlePointerDown,
  };
}
