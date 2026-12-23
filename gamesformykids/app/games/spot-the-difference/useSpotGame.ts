'use client';
import { useState, useCallback, useRef, useEffect } from 'react';
import { speakHebrew } from '@/lib/utils/speech/speaker';
import { useTimeout } from '@/hooks/shared/useTimeout';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { SCENES, TIMER_START, DIFF_POINTS, SPOKEN_HINTS, SPOKEN_SCENE_PHRASES, spokenDiffCount } from './data';
import { isPageHidden } from '@/lib/utils/game/pageHidden';

type Phase = 'menu' | 'playing' | 'result';

export function useSpotGame() {
  const [phase, setPhase]       = useState<Phase>('menu');
  const [sceneIdx, setSceneIdx] = useState(0);
  const [found, setFound]       = useState<Set<number>>(new Set());
  const [timeLeft, setTimeLeft] = useState(TIMER_START);
  const [score, setScore]       = useState(0);
  const [wrongIdx, setWrongIdx] = useState<number | null>(null);
  const [shakePanel, setShake]  = useState(false);
  const timerRef  = useRef<ReturnType<typeof setInterval> | null>(null);
  // Delayed intro line, end-of-scene result and wrong-tap flash: all cancelled
  // on unmount, and the first two when a new scene starts.
  const introTimer  = useTimeout();
  const resultTimer = useTimeout();
  const flashTimer  = useTimeout();

  // Refs to avoid stale closures
  const phaseRef    = useRef<Phase>('menu');
  const sceneIdxRef = useRef(0);
  const foundRef    = useRef<Set<number>>(new Set());
  const scoreRef    = useRef(0);
  const timeLeftRef = useRef(TIMER_START);

  phaseRef.current    = phase;
  sceneIdxRef.current = sceneIdx;
  foundRef.current    = found;
  scoreRef.current    = score;

  const stopTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const startScene = useCallback((idx: number, initialScore = 0) => {
    setSceneIdx(idx);
    setFound(new Set());
    timeLeftRef.current = TIMER_START;
    setTimeLeft(TIMER_START);
    setScore(initialScore);
    setWrongIdx(null);
    setPhase('playing');
    const s = SCENES[idx]!;
    resultTimer.clear();
    introTimer.set(() => speakHebrew(`מְצָא ${spokenDiffCount(s.diffs.length)} ${SPOKEN_SCENE_PHRASES[s.name] ?? s.name}!`, { interrupt: true }), 300);
  }, [introTimer, resultTimer]);

  const startGame = useCallback(() => {
    const idx = Math.floor(Math.random() * SCENES.length);
    startScene(idx, 0);
  }, [startScene]);

  useEffect(() => {
    if (phase !== 'playing') return;
    timerRef.current = setInterval(() => {
      if (isPageHidden()) return; // the clock stops while the child is away
      // Side effects (stopping the timer, ending the round) stay outside the state updater
      const next = Math.max(0, timeLeftRef.current - 1);
      timeLeftRef.current = next;
      setTimeLeft(next);
      if (next === 0) {
        stopTimer();
        setPhase('result');
      }
    }, 1000);
    return stopTimer;
  }, [phase, stopTimer]);

  const handleTap = useCallback((index: number) => {
    if (phaseRef.current !== 'playing') return;
    const scene = SCENES[sceneIdxRef.current]!;
    const foundSet = foundRef.current;
    const diff = scene.diffs.find(d => d.index === index);

    // A difference already found (shown green with ✓) is not a wrong tap — it used to flash red
    // and say "no difference here". Nor is any tap in the pause after the last one is found.
    if ((diff && foundSet.has(index)) || foundSet.size >= scene.diffs.length) return;

    if (diff) {
      const newFound = new Set(foundSet);
      newFound.add(index);
      setFound(newFound);
      const newScore = scoreRef.current + DIFF_POINTS;
      setScore(newScore);
      speakHebrew(`כֵּן! מָצָאתָ! ${SPOKEN_HINTS[diff.hint] ?? diff.hint}`, { interrupt: true });

      if (newFound.size >= scene.diffs.length) {
        stopTimer();
        resultTimer.set(() => {
          setPhase('result');
          speakHebrew(`מַדְהִים! מָצָאתָ אֶת כָּל הַהֶבְדֵּלִים!`, { interrupt: true });
        }, 600);
      }
    } else {
      setWrongIdx(index);
      setShake(true);
      speakHebrew('לֹא הֶבְדֵּל כָּאן!', { interrupt: true });
      flashTimer.set(() => {
        setWrongIdx(null);
        setShake(false);
      }, 500);
    }
  }, [stopTimer, resultTimer, flashTimer]);

  useEffect(() => () => {
    stopTimer();
  }, [stopTimer]);

  const { saveGameResultRef } = useGameCompletion('spot-the-difference');
  usePhaseGameCompletion(
    phase,
    saveGameResultRef,
    () => ({ score: scoreRef.current, level: 1 }),
    ['result'],
  );

  return {
    phase, sceneIdx, found, timeLeft, score, wrongIdx, shakePanel,
    setPhase, startGame, startScene, handleTap, stopTimer,
    scene: SCENES[sceneIdx]!,
    SCENES,
  };
}
