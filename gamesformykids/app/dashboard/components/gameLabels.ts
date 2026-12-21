import { GamesRegistry } from '@/lib/registry/gamesRegistry';

/** A game's title and emoji as the registry lists them; an unregistered id shows as itself. */
export function getGameLabel(gameType: string): { name: string; emoji: string } {
  const game = GamesRegistry.getGameById(gameType);
  return game ? { name: game.title, emoji: game.emoji } : { name: gameType, emoji: '🎮' };
}
