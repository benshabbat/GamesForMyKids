'use client';
import { useEffect, useRef } from 'react';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { useSheshBeshStore } from '../sheshBeshGameStore';
import type { GamePhase } from '../types';

const isActive = (phase: GamePhase) => phase === 'rolling' || phase === 'moving' || phase === 'computer';

/**
 * Saves the result once when a game ends (active -> won/lost).
 * Call it from an always-mounted component: the board unmounts in the same render the game ends.
 */
export function useSheshBeshCompletion() {
  const phase = useSheshBeshStore(s => s.phase);
  const { saveGameResultRef } = useGameCompletion('shesh-besh');
  const startTimeRef = useRef(0);
  const prevPhaseRef = useRef(phase);

  useEffect(() => {
    const prev = prevPhaseRef.current;
    prevPhaseRef.current = phase;

    if (isActive(phase) && !isActive(prev)) {
      startTimeRef.current = Date.now();
    } else if (isActive(prev) && (phase === 'won' || phase === 'lost')) {
      const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
      saveGameResultRef.current({
        score: useSheshBeshStore.getState().playerScore,
        level: 1,
        durationSeconds,
      });
    }
  }, [phase, saveGameResultRef]);
}
