'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import { useRefState } from '@/hooks/shared/useRefState';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { useCanvasLoop } from '@/hooks/canvas/useCanvasLoop';
import { useCanvasResize } from '@/hooks/canvas/useCanvasResize';
import { speakHebrew } from '@/lib/utils/speech/speaker';
import { hebrewLetterName } from '@/lib/constants/hebrewAlphabet';
import { shuffle as shuffled } from '@/lib/utils/game/cardUtils';
import {
  LETTER_WORDS,
  ROUNDS_PER_GAME,
  CATCHES_TO_EVOLVE,
  MAX_LIVES,
  BUCKET_W,
  BUCKET_H,
  LETTER_RADIUS,
  SPAWN_INTERVAL,
  FALL_SPEED_MIN,
  FALL_SPEED_MAX,
  SPAWN_INTERVAL_STEP,
  MIN_SPAWN_INTERVAL,
  FALL_SPEED_STEP,
  type FallingLetter,
  type LetterWord,
} from './letterGrowConstants';
import { drawLetterGrowScene } from './letterGrowDraw';

export { ROUNDS_PER_GAME, CATCHES_TO_EVOLVE, MAX_LIVES } from './letterGrowConstants';

let _nextId = 0;

type LetterGrowPhase = 'menu' | 'playing' | 'evolving' | 'result';

/**
 * The phase the completion tracker sees. The evolve animation between rounds is part of the same
 * game: a win ends evolving → result, and the tracker only saves on playing → result, so without
 * this a game the child won (all rounds) was never saved — only a lost one was.
 */
export function completionPhaseOf(phase: LetterGrowPhase): string {
  return phase === 'evolving' ? 'playing' : phase;
}

export function useLetterGrowGame() {
  const [phase, setPhase, phaseRef] = useRefState<LetterGrowPhase>('menu');
  const [lives, setLives] = useState(MAX_LIVES);
  const [catchCount, setCatchCount] = useState(0);
  const [score, setScore] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [evolveInfo, setEvolveInfo] = useState<LetterWord | null>(null);
  const [hurtFlash, setHurtFlash] = useState(false);
  const [goodCatches, setGoodCatches] = useState(0);
  const [badCatches, setBadCatches] = useState(0);

  const livesRef = useRef(MAX_LIVES);
  const catchCountRef = useRef(0);
  const scoreRef = useRef(0);
  const roundIdxRef = useRef(0);
  const roundLettersRef = useRef<LetterWord[]>([]);
  const fallingRef = useRef<FallingLetter[]>([]);
  const bucketXRef = useRef(0.5);
  const spawnTimerRef = useRef(0);
  const hurtTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const evolveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pending timeouts must not outlive the component (they would set state after unmount).
  useEffect(() => () => {
    if (hurtTimerRef.current) clearTimeout(hurtTimerRef.current);
    if (evolveTimerRef.current) clearTimeout(evolveTimerRef.current);
  }, []);

  const currentTarget = () => roundLettersRef.current[roundIdxRef.current];

  const spawnLetter = useCallback((W: number) => {
    const target = currentTarget();
    if (!target) return;
    const isTarget = Math.random() < 0.55;
    let letter: string;
    if (isTarget) {
      letter = target.letter;
    } else {
      const others = LETTER_WORDS.filter(lw => lw.letter !== target.letter);
      letter = (others[Math.floor(Math.random() * others.length)] ?? LETTER_WORDS[0]!).letter;
    }
    fallingRef.current.push({
      id: _nextId++,
      x: LETTER_RADIUS + Math.random() * (W - LETTER_RADIUS * 2),
      y: -LETTER_RADIUS,
      vy: (FALL_SPEED_MIN + Math.random() * (FALL_SPEED_MAX - FALL_SPEED_MIN)) * (1 + roundIdxRef.current * FALL_SPEED_STEP),
      letter,
      isTarget,
    });
  }, []);

  const advanceRound = useCallback(() => {
    const next = roundIdxRef.current + 1;
    scoreRef.current = next;
    setScore(next);
    if (next >= ROUNDS_PER_GAME) {
      setPhase('result');
    } else {
      roundIdxRef.current = next;
      setRoundIdx(next);
      catchCountRef.current = 0;
      setCatchCount(0);
      fallingRef.current = [];
      spawnTimerRef.current = 0;
      setPhase('playing');
      const nextTarget = roundLettersRef.current[next];
      if (nextTarget) speakHebrew(hebrewLetterName(nextTarget.letter), { interrupt: true });
    }
  }, [setPhase]);

  const triggerEvolution = useCallback(() => {
    const target = currentTarget();
    if (!target) return;
    setPhase('evolving');
    setEvolveInfo(target);
    fallingRef.current = [];
    speakHebrew(target.word, { interrupt: true });
    evolveTimerRef.current = setTimeout(() => advanceRound(), 2800);
  }, [advanceRound, setPhase]);

  const startGame = useCallback(() => {
    const chosen = shuffled(LETTER_WORDS).slice(0, ROUNDS_PER_GAME);
    roundLettersRef.current = chosen;
    roundIdxRef.current = 0;
    livesRef.current = MAX_LIVES;
    catchCountRef.current = 0;
    scoreRef.current = 0;
    fallingRef.current = [];
    spawnTimerRef.current = 0;
    bucketXRef.current = 0.5;
    setLives(MAX_LIVES);
    setCatchCount(0);
    setScore(0);
    setRoundIdx(0);
    setEvolveInfo(null);
    setGoodCatches(0);
    setBadCatches(0);
    setHurtFlash(false);
    if (hurtTimerRef.current) clearTimeout(hurtTimerRef.current);
    if (evolveTimerRef.current) clearTimeout(evolveTimerRef.current);
    setPhase('playing');
    speakHebrew(hebrewLetterName(chosen[0]?.letter ?? ''), { interrupt: true });
  }, [setPhase]);

  const canvasRef = useCanvasLoop(useCallback((ctx: CanvasRenderingContext2D, dt: number) => {
    if (phaseRef.current !== 'playing') return;

    const W = ctx.canvas.width;
    const H = ctx.canvas.height;

    spawnTimerRef.current -= dt;
    if (spawnTimerRef.current <= 0) {
      spawnLetter(W);
      spawnTimerRef.current = Math.max(MIN_SPAWN_INTERVAL, SPAWN_INTERVAL - roundIdxRef.current * SPAWN_INTERVAL_STEP);
    }

    const bucketX = bucketXRef.current * W;
    const bucketY = H - BUCKET_H - 12;

    const survived: FallingLetter[] = [];
    let caught: FallingLetter | null = null;
    for (const fl of fallingRef.current) {
      fl.y += fl.vy * dt;
      if (fl.y - LETTER_RADIUS > H) continue;
      if (!caught && fl.y + LETTER_RADIUS >= bucketY && fl.y - LETTER_RADIUS <= bucketY + BUCKET_H) {
        const dx = Math.abs(fl.x - bucketX);
        if (dx < BUCKET_W / 2 + LETTER_RADIUS * 0.4) { caught = fl; continue; }
      }
      survived.push(fl);
    }
    fallingRef.current = survived;

    if (caught) {
      if (caught.isTarget) {
        setGoodCatches(n => n + 1);
        catchCountRef.current += 1;
        setCatchCount(catchCountRef.current);
        if (catchCountRef.current >= CATCHES_TO_EVOLVE) { triggerEvolution(); return; }
      } else {
        livesRef.current -= 1;
        setLives(livesRef.current);
        setBadCatches(n => n + 1);
        setHurtFlash(true);
        if (hurtTimerRef.current) clearTimeout(hurtTimerRef.current);
        hurtTimerRef.current = setTimeout(() => setHurtFlash(false), 300);
        if (livesRef.current <= 0) { setPhase('result'); return; }
      }
    }

    const target = roundLettersRef.current[roundIdxRef.current];
    drawLetterGrowScene(ctx, W, H, fallingRef.current, bucketX, bucketY, target);
  }, [spawnLetter, triggerEvolution, setPhase, phaseRef]));

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    bucketXRef.current = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
  }, []);

  useCanvasResize(canvasRef);

  const target = roundLettersRef.current[roundIdx];

  const { saveGameResultRef } = useGameCompletion('letter-grow');
  usePhaseGameCompletion(completionPhaseOf(phase), saveGameResultRef, () => ({ score: scoreRef.current, level: 1 }));

  return {
    goodCatches, badCatches,
    phase, lives, catchCount, score, roundIdx, evolveInfo, hurtFlash,
    target, canvasRef, startGame, handlePointerMove,
  };
}
