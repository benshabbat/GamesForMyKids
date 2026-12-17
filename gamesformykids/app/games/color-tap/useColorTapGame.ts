'use client';
import { useColorTapStore } from './colorTapStore';
import { createPhaseGameHook } from '@/hooks/shared/progress';

export { getTimePerQ } from './colorTapStore';

export const useColorTapGame = createPhaseGameHook(
  useColorTapStore,
  'color-tap',
  (s) => ({ score: s.score, level: 1 }),
);
