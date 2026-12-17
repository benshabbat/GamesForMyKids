'use client';

import { useSyncExternalStore } from 'react';
import {
  getGameOverridesCache,
  subscribeGameOverrides,
  DEFAULT_GAME_OVERRIDES,
  type GameOverridesMap,
  type GameOverrideStatus,
} from '@/lib/registry/gameOverrides';

/**
 * The admin game overrides (hidden/featured), re-rendering when GameOverridesProvider's
 * fetch resolves. Pass it to GamesRegistry.getAllGameRegistrations() inside a memo so
 * lists drop hidden games once they're known. The code defaults (retired games) on the server and during hydration.
 */
export function useGameOverrides(): GameOverridesMap {
  return useSyncExternalStore(subscribeGameOverrides, getGameOverridesCache, () => DEFAULT_GAME_OVERRIDES);
}

/** The override for one game (code defaults until the admin overrides have loaded). */
export function useGameOverrideStatus(gameId: string): GameOverrideStatus {
  return useGameOverrides()[gameId] ?? 'visible';
}
