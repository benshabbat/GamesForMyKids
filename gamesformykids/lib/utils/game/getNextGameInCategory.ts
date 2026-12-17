import { GAME_CATEGORIES } from '@/lib/constants/gameCategories';
import { GamesRegistry } from '@/lib/registry/gamesRegistry';

export interface NextGameInfo {
  id: string;
  title: string;
  emoji: string;
  href: string;
}

/** The nearest listed game `step` places away in the game's category, wrapping around. */
function neighbourInCategory(gameType: string, step: 1 | -1): NextGameInfo | null {
  for (const category of Object.values(GAME_CATEGORIES)) {
    const ids = category.gameIds;
    const idx = ids.indexOf(gameType);
    if (idx === -1) continue;
    for (let offset = 1; offset < ids.length; offset++) {
      const id = ids[(((idx + step * offset) % ids.length) + ids.length) % ids.length];
      if (!id || id === gameType) continue;
      const reg = GamesRegistry.getListedGameById(id);
      if (reg) return { id, title: reg.title, emoji: reg.emoji, href: reg.href };
    }
  }
  return null;
}

export function getNextGameInCategory(gameType: string): NextGameInfo | null {
  return neighbourInCategory(gameType, 1);
}

export function getPrevGameInCategory(gameType: string): NextGameInfo | null {
  return neighbourInCategory(gameType, -1);
}
