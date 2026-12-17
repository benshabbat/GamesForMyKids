'use client';

import { useEffect, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useSimonStore, BUTTONS } from './simonStore';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { playTone } from '@/lib/utils/audio/playTone';

import type { ButtonId } from './simonStore';

const WRONG_TONE_HZ = 140;

function toneOf(id: ButtonId): number {
  return BUTTONS.find((b) => b.id === id)?.tone ?? 330;
}

/**
 * Single source of Simon's game logic. Instantiate it ONCE (in SimonGame) and pass the values down —
 * each instance owns its own completion-saving effects and sequence playback.
 */
export function useSimonGame() {
  const { phase, activeColor, playerIdx, best, roundScore, sequence, initGame,
          setActiveColor, setPhase, setPlayerIdx, abandonGame } =
    useSimonStore(useShallow((s) => ({
      phase: s.phase, activeColor: s.activeColor, playerIdx: s.playerIdx, best: s.best,
      roundScore: s.roundScore, sequence: s.sequence, initGame: s.initGame,
      setActiveColor: s.setActiveColor, setPhase: s.setPhase, setPlayerIdx: s.setPlayerIdx,
      abandonGame: s.abandonGame,
    })));

  // Generation token: every new game / unmount bumps it, which cancels any sequence replay
  // or delayed callback that is still waiting on a timeout.
  const genRef = useRef(0);

  const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

  const flash = async (id: ButtonId, ms: number) => {
    setActiveColor(id);
    playTone(toneOf(id), ms);
    await wait(ms);
    setActiveColor(null);
    await wait(120);
  };

  const runSequence = async (seq: ButtonId[], gen: number) => {
    setPhase('showing');
    setPlayerIdx(0);
    await wait(500);
    const speed = Math.max(280, 650 - seq.length * 25);
    for (const id of seq) {
      if (gen !== genRef.current || useSimonStore.getState().phase !== 'showing') return;
      await flash(id, speed);
    }
    if (gen !== genRef.current || useSimonStore.getState().phase !== 'showing') return;
    setPhase('input');
    setPlayerIdx(0);
  };

  const startGame = () => {
    genRef.current += 1;
    initGame();
    const { sequence: seq } = useSimonStore.getState();
    void runSequence(seq, genRef.current);
  };

  // Leaving the page: cancel pending playback and reset the store so the next visit starts clean.
  useEffect(() => () => {
    genRef.current += 1;
    abandonGame();
  }, [abandonGame]);

  const { saveGameResultRef } = useGameCompletion('simon');
  const startTimeRef = useRef<number>(0);

  // Record start time when game begins (showing = sequence display, which is start of a round)
  useEffect(() => {
    if (phase === 'showing' && sequence.length === 1) {
      startTimeRef.current = Date.now();
    }
  }, [phase, sequence.length]);

  // Persist result when game ends
  useEffect(() => {
    if (phase === 'dead') {
      const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
      saveGameResultRef.current({ score: roundScore, level: 1, durationSeconds });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const handleTap = (id: string) => {
    const result = useSimonStore.getState().registerTap(id as ButtonId);
    if (result === 'ignored') return;

    if (result === 'wrong') playTone(WRONG_TONE_HZ, 450);
    else playTone(toneOf(id as ButtonId), 200);

    setActiveColor(id as ButtonId);
    setTimeout(() => setActiveColor(null), 180);

    if (result === 'round-complete') {
      // registerTap already flipped the phase to 'showing' (input is locked); replay after
      // a short pause. Skip it if the game has since been left, restarted or ended.
      const gen = genRef.current;
      setTimeout(() => {
        if (gen !== genRef.current) return;
        const { phase: currentPhase, sequence: seq } = useSimonStore.getState();
        if (currentPhase === 'showing') void runSequence(seq, gen);
      }, 900);
    }
  };

  return { phase, activeColor, playerIdx, best, roundScore, sequenceLength: sequence.length, startGame, handleTap };
}

