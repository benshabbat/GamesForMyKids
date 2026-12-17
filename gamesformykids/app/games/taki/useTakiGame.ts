'use client';
import { createShallowHook } from '@/lib/stores/utils/sliceUtils';
import { useTakiStore } from './takiGameStore';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { useAiTurnTimer } from '@/hooks/shared/useAiTurnTimer';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';

const useStoreBase = createShallowHook(useTakiStore);

// Installs the computer-turn timer and result saving — call from TakiGame only.
// Child components read the store directly, otherwise every instance schedules its own AI timer.
export function useTakiGame() {
  const state = useStoreBase();
  const { saveGameResultRef } = useGameCompletion('taki');

  usePhaseGameCompletion(
    state.phase,
    saveGameResultRef,
    () => ({ score: state.playerScore, level: 1 }),
    ['won', 'lost'],
  );

  // Computer AI turn timer — delays the computer move for a natural feel
  useAiTurnTimer(
    state.phase === 'playing' && state.currentTurn === 'computer',
    state.inTakiSequence ? 600 : 1100,
    state.computerTurn,
    state.turnId,
  );

  return state;
}
