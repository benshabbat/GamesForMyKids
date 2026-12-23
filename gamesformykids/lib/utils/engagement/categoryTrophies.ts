import { GAME_CATEGORIES } from '@/lib/constants/gameCategories';
import { GamesRegistry } from '@/lib/registry/gamesRegistry';
import { safeGetItem, safeSetItem } from '@/lib/utils/safeStorage';
import type { GameSession } from '@/lib/types/hooks/progress';

const TROPHY_LS_KEY = 'gfk_category_trophies';

export interface CategoryTrophy {
  title: string;
}

function readTrophies(): Set<string> {
  try {
    return new Set<string>(JSON.parse(safeGetItem(TROPHY_LS_KEY) ?? '[]') as string[]);
  } catch {
    return new Set<string>();
  }
}

/**
 * The first category whose every available game has been played and whose trophy was not given
 * yet — and marks it as given, so each trophy is shown once. Null when there is none.
 */
export function claimCategoryTrophy(sessions: readonly GameSession[]): CategoryTrophy | null {
  const given = readTrophies();
  const played = new Set(sessions.map((s) => String(s.gameType)));
  const available = new Set(
    GamesRegistry.getAllGameRegistrations().filter((g) => g.available).map((g) => String(g.id)),
  );
  for (const [key, category] of Object.entries(GAME_CATEGORIES)) {
    if (given.has(key)) continue;
    const ids = category.gameIds.filter((id) => available.has(id));
    if (ids.length === 0 || !ids.every((id) => played.has(id))) continue;
    safeSetItem(TROPHY_LS_KEY, JSON.stringify([...given, key]));
    return { title: category.title };
  }
  return null;
}
