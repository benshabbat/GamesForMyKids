'use client';
import { useState, useRef, useCallback } from 'react';
import { useRefState } from '@/hooks/shared/useRefState';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { useCanvasLoop } from '@/hooks/canvas/useCanvasLoop';
import { useTimedFeedback } from '@/hooks/canvas/useTimedFeedback';
import { useCanvasAttach } from '@/hooks/canvas/useCanvasAttach';
import { pointerToCanvas } from '@/hooks/canvas/pointerToCanvas';
import { FISHING_WAVES, type FishingWave } from './wordFishingData';
import { shuffle } from '@/lib/utils/game/cardUtils';
import { spawnFish, stepFish, findFishAt, rescaleFish, type Fish } from './wordFishingEngine';
import { drawFishingScene } from './wordFishingRenderer';

export const MAX_LIVES = 3;
/** A round plays a random subset of the waves; all of them was too long for young children. */
const WAVES_PER_GAME = 10;

export function useWordFishingGame() {
  const [phase, setPhase, phaseRef] = useRefState<'menu' | 'playing' | 'result'>('menu');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [question, setQuestion] = useState('');
  const { feedback, showFeedback, tickFeedback, resetFeedback } = useTimedFeedback();
  const [wave, setWave] = useState(0);
  const [mistakes, setMistakes] = useState(0);

  const fishRef = useRef<Fish[]>([]);
  const wavesRef = useRef<FishingWave[]>([]);
  const waveIdxRef = useRef(0);
  const livesRef = useRef(MAX_LIVES);
  const scoreRef = useRef(0);
  const canvasSize = useRef({ w: 1, h: 1 });

  const startGame = useCallback(() => {
    const shuffled = shuffle(FISHING_WAVES).slice(0, WAVES_PER_GAME);
    wavesRef.current = shuffled;
    waveIdxRef.current = 0;
    livesRef.current = MAX_LIVES;
    scoreRef.current = 0;
    fishRef.current = [];
    setScore(0); setLives(MAX_LIVES); setWave(0); setMistakes(0); resetFeedback();
    setQuestion(shuffled[0]?.question ?? '');
    setPhase('playing');
  }, [setPhase, resetFeedback]);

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
      showFeedback(`✅ כל הכבוד! ${fish.emoji} ${fish.label}!`, true, 1200);
      const nextIdx = waveIdxRef.current + 1;
      if (nextIdx >= wavesRef.current.length) { setPhase('result'); return; }
      waveIdxRef.current = nextIdx;
      const { w, h } = canvasSize.current;
      loadWave(nextIdx, w, h);
    } else {
      fish.disabled = true;
      setMistakes(m => m + 1);
      livesRef.current -= 1; setLives(livesRef.current);
      showFeedback(`❌ ${fish.emoji} ${fish.label} — זה לא הנכון!`, false, 1000);
      if (livesRef.current <= 0) setPhase('result');
    }
  }, [loadWave, setPhase, phaseRef, showFeedback]);

  const canvasRef = useCanvasLoop(useCallback((ctx: CanvasRenderingContext2D, dt: number) => {
    if (phaseRef.current !== 'playing') return;
    const canvas = ctx.canvas;
    const W = canvas.width; const H = canvas.height;
    canvasSize.current = { w: W, h: H };

    if (fishRef.current.length === 0) loadWave(waveIdxRef.current, W, H);
    tickFeedback(dt);

    stepFish(fishRef.current, dt, W, H);

    drawFishingScene(ctx, fishRef.current, W, H);
  }, [loadWave, phaseRef, tickFeedback]));

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phaseRef.current !== 'playing') return;
    const { x: px, y: py } = pointerToCanvas(e.currentTarget, e.clientX, e.clientY);
    const fish = findFishAt(fishRef.current, px, py);
    if (fish) handleCatch(fish);
  }, [handleCatch, phaseRef]);

  useCanvasAttach(canvasRef, (canvas) => {
    const resize = () => {
      const { w: oldW, h: oldH } = canvasSize.current;
      canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
      // Keep the current wave: only rescale and clamp fish positions to the new size.
      if (fishRef.current.length > 0 && oldW > 1 && oldH > 1 && canvas.width > 0 && canvas.height > 0) {
        rescaleFish(fishRef.current, oldW, oldH, canvas.width, canvas.height);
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
