import { GAMES_REGISTRY } from '@/lib/registry/gamesRegistryData';
import type { GameLoadingProps } from '@/lib/types';

/** What a game's loading screen says about it before the game itself has loaded. */
export type GameShellInfo = Required<Pick<GameLoadingProps, 'emoji' | 'title' | 'description'>>;

/**
 * The registry's emoji, title and description for a game, or null when the game
 * isn't registered (its loading screen then falls back to the generic one).
 * Plain strings only, so the result can cross from the server page to the client.
 */
export function getGameShellInfo(gameId: string): GameShellInfo | null {
  const game = GAMES_REGISTRY.find((g) => g.id === gameId);
  if (!game) return null;
  return { emoji: game.emoji, title: game.title, description: game.description };
}
