'use client';
import { createPhaseGameHook } from '@/hooks/shared/progress/createPhaseGameHook';
import { percentOf } from '@/lib/utils/arcadeMedal';
import { mathRaceLevel, useMathRaceStore } from './mathRaceStore';

const useBase = createPhaseGameHook(
  useMathRaceStore,
  'math-race',
  (s) => ({ score: s.score, level: mathRaceLevel(s.score) }),
  ['dead'],
);

export function useMathRaceGame() {
  const state = useBase();
  // The move to the next question after the ✅/❌ feedback is scheduled by the store itself, so
  // every component that calls this hook can do so without each one scheduling its own advance.
  return { ...state, accuracy: percentOf(state.correct, state.total) };
}
