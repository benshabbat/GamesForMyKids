'use client';

import { useGameTypeStore } from '@/lib/stores/gameTypeStore';
import { useBaseGame } from '@/hooks/shared/game-state/useBaseGame';
import type { BaseGameItem, GameType } from '@/lib/types/core/base';
import type { UseBaseGameConfig } from '@/lib/types/hooks/game-state';

/**
 * Shared by the geography card games: reads items from the store (loaded server-side) and
 * builds a pronunciation map that speaks the country name (item.plural) instead of the
 * answer shown on the card (item.hebrew).
 */
function useCountryNameGame(
  gameType: GameType,
  options: Pick<UseBaseGameConfig, 'uniqueByField'> = {},
): ReturnType<typeof useBaseGame> {
  const items = useGameTypeStore((s) => s.gameItems) as BaseGameItem[];
  const pronunciations = (items ?? []).reduce<Record<string, string>>((acc, item) => {
    acc[item.name] = item.plural ?? item.hebrew;
    return acc;
  }, {});
  return useBaseGame({
    gameType,
    items: items ?? [],
    pronunciations,
    gameConstants: { BASE_COUNT: 4, INCREMENT: 0, LEVEL_THRESHOLD: 99 },
    ...options,
  });
}

/** geography-capitals: the card shows the capital, the child hears the country. */
export function useGeographyCapitalsGame(): ReturnType<typeof useBaseGame> {
  return useCountryNameGame('geography-capitals');
}

/**
 * geography-continents: as capitals, plus uniqueByField: 'color' so that the 4 wrong-answer
 * options always come from different continents (color field = continent).
 */
export function useGeographyContinentsGame(): ReturnType<typeof useBaseGame> {
  return useCountryNameGame('geography-continents', { uniqueByField: 'color' });
}
