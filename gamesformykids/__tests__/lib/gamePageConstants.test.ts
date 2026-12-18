import { describe, it, expect } from 'vitest';
import { SUPPORTED_GAMES, CUSTOM_GAME_IDS, CUSTOM_GAME_TYPES } from '@/app/games/[gameType]/gamePageConstants';

describe('game route lists', () => {
  // Custom games are spread into SUPPORTED_GAMES from CUSTOM_GAME_IDS — listing one again by hand
  // would duplicate its static route and sitemap entry.
  it('lists every game once', () => {
    const dupes = SUPPORTED_GAMES.filter((id, i) => SUPPORTED_GAMES.indexOf(id) !== i);
    expect(dupes).toEqual([]);
  });

  it('routes every custom game', () => {
    expect(CUSTOM_GAME_TYPES.size).toBe(CUSTOM_GAME_IDS.length);
    expect(CUSTOM_GAME_IDS.filter((id) => !(SUPPORTED_GAMES as readonly string[]).includes(id))).toEqual([]);
  });
});
