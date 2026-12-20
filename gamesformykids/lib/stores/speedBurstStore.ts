'use client';

import { makeStore } from './createStore';

interface SpeedBurstState {
  enabled: boolean;
  /** Bumped by `restart()`; SpeedBurstTimer keys its round on it, so a new round starts fresh. */
  runId: number;
}

interface SpeedBurstActions {
  toggle: () => void;
  /** Leaves speed mode. */
  reset: () => void;
  /** Starts a new 60-second round and stays in speed mode. */
  restart: () => void;
}

export const useSpeedBurstStore = makeStore<SpeedBurstState & SpeedBurstActions>(
  'SpeedBurstStore',
  (set) => ({
    enabled: false,
    runId: 0,
    toggle: () => set((s) => ({ enabled: !s.enabled }), false, 'speedBurst/toggle'),
    reset: () => set({ enabled: false }, false, 'speedBurst/reset'),
    restart: () => set((s) => ({ enabled: true, runId: s.runId + 1 }), false, 'speedBurst/restart'),
  }),
);
