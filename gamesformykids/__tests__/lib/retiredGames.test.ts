import { describe, it, expect, afterEach } from 'vitest';
import {
  RETIRED_GAME_IDS,
  DEFAULT_GAME_OVERRIDES,
  setGameOverridesCache,
  getGameOverridesCache,
  isGameHidden,
} from '@/lib/registry/gameOverrides';
import { GamesRegistry } from '@/lib/registry/gamesRegistry';
import { GAMES_REGISTRY } from '@/lib/registry/gamesRegistryData';
import { HOLIDAY_CONFIGS } from '@/lib/constants/holidayLanes';
import { LEARNING_PATHS } from '@/lib/constants/learningPaths';
import { getNextGameInCategory, getPrevGameInCategory } from '@/lib/utils/game/getNextGameInCategory';
import { GAME_CATEGORIES } from '@/lib/constants/gameCategories';
import sitemap from '@/app/sitemap';

const retired = new Set<string>(RETIRED_GAME_IDS);

afterEach(() => setGameOverridesCache({}));

describe('retired games', () => {
  it('names only registered games', () => {
    const registered = new Set(GAMES_REGISTRY.map((g) => g.id));
    expect(RETIRED_GAME_IDS.filter((id) => !registered.has(id))).toEqual([]);
  });

  it('are hidden by default, before any admin override loads', () => {
    expect(getGameOverridesCache()).toEqual(DEFAULT_GAME_OVERRIDES);
    for (const id of RETIRED_GAME_IDS) expect(isGameHidden(id)).toBe(true);
    expect(isGameHidden('snake')).toBe(false);
  });

  it('drop out of the game list but keep their page lookup', () => {
    const listed = GamesRegistry.getAllGameRegistrations().map((g) => g.id);
    expect(listed.filter((id) => retired.has(id))).toEqual([]);
    expect(listed).toHaveLength(GAMES_REGISTRY.length - RETIRED_GAME_IDS.length);
    expect(GamesRegistry.getGameById('vehicles')?.id).toBe('vehicles');
    expect(GamesRegistry.getListedGameById('vehicles')).toBeUndefined();
  });

  it('come back when an admin marks one visible, while the rest stay hidden', () => {
    setGameOverridesCache({ vehicles: 'visible', snake: 'hidden' });
    expect(isGameHidden('vehicles')).toBe(false);
    expect(isGameHidden('car-brands')).toBe(true);
    expect(isGameHidden('snake')).toBe(true);
  });

  it('are not linked from holiday lanes or learning paths', () => {
    const linked = [...HOLIDAY_CONFIGS, ...LEARNING_PATHS].flatMap((x) => x.gameIds);
    expect(linked.filter((id) => retired.has(id))).toEqual([]);
  });

  it('are skipped by next/previous game in category', () => {
    for (const category of Object.values(GAME_CATEGORIES)) {
      for (const id of category.gameIds) {
        for (const neighbour of [getNextGameInCategory(id), getPrevGameInCategory(id)]) {
          if (neighbour) expect(retired.has(neighbour.id), `${id} -> ${neighbour.id}`).toBe(false);
        }
      }
    }
  });

  it('are left out of sitemap.xml', () => {
    const urls = sitemap().map((r) => r.url);
    expect(urls.some((u) => u.endsWith('/games/snake'))).toBe(true);
    expect(urls.filter((u) => RETIRED_GAME_IDS.some((id) => u.endsWith(`/games/${id}`)))).toEqual([]);
  });
});
