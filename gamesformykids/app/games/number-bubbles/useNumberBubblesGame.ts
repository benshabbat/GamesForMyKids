'use client';
import { useEffect } from 'react';
import { createShallowHook } from '@/lib/stores/utils/sliceUtils';
import { useNumberBubblesStore } from './numberBubblesStore';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { isPageHidden } from '@/lib/utils/game/pageHidden';

const useStoreBase = createShallowHook(useNumberBubblesStore);

// Installs the tick/flash timers and result saving — call from NumberBubblesGame only.
// Child components read the store directly, otherwise every instance runs its own timers.
export function useNumberBubblesGame() {
  const state = useStoreBase();
  const { saveGameResultRef } = useGameCompletion('number-bubbles');

  // Game timer — ticks every 100ms while playing
  useEffect(() => {
    if (state.phase !== 'playing') return;
    let last = Date.now();
    let playedMs = 0;
    const id = setInterval(() => {
      const now = Date.now();
      // Time away doesn't count. The step is capped too: a frozen tab's first tick on the way
      // back would otherwise add the whole absence at once.
      if (!isPageHidden()) playedMs += Math.min(now - last, 1000);
      last = now;
      state.tick(Math.floor(playedMs / 100) / 10);
    }, 100);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase]);

  // Clear wrong-answer flash after 600ms
  useEffect(() => {
    if (!state.wrong) return;
    const id = setTimeout(state.clearWrong, 600);
    return () => clearTimeout(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.wrong]);

  // Persist a result each time a level is completed (playing → results).
  usePhaseGameCompletion(
    state.phase,
    saveGameResultRef,
    () => ({ score: state.level, level: state.level }),
    ['results'],
  );

  return state;
}
