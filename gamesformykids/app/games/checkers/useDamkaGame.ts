'use client';
import { createShallowHook } from '@/lib/stores/utils/sliceUtils';
import { useDamkaStore } from './damkaStore';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { useAiTurnTimer } from '@/hooks/shared/useAiTurnTimer';

const useStoreBase = createShallowHook(useDamkaStore);

const AI_DELAY_MS = 700;

// Installs the computer-turn timer and result saving — call from DamkaGame only.
// Child components read the store directly, otherwise every instance schedules its own AI timer.
export function useDamkaGame() {
  const state = useStoreBase();
  const { saveGameResultRef } = useGameCompletion('checkers');

  // Track game start/end for session stats
  usePhaseGameCompletion(
    state.phase,
    saveGameResultRef,
    () => ({ score: state.playerScore, level: 1 }),
    ['won', 'lost', 'draw'],
  );

  // Schedule AI move after player's turn with a short think delay
  useAiTurnTimer(
    state.phase === 'playing' && state.currentTurn === 'computer',
    AI_DELAY_MS,
    state.doComputerMove,
  );

  return state;
}
