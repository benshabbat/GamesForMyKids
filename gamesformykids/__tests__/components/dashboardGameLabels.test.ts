import { describe, expect, it } from 'vitest';
import { getGameLabel } from '@/app/dashboard/components/gameLabels';
import { GamesRegistry } from '@/lib/registry/gamesRegistry';

describe('dashboard game labels', () => {
  it('shows every registered game with its registry title and emoji', () => {
    for (const game of GamesRegistry.getAllGameRegistrations({})) {
      expect(getGameLabel(game.id)).toEqual({ name: game.title, emoji: game.emoji });
    }
  });

  it('falls back to the id for a game the registry does not know', () => {
    expect(getGameLabel('no-such-game')).toEqual({ name: 'no-such-game', emoji: '🎮' });
  });
});
