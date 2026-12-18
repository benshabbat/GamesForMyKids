'use client';

import { useBaseGame } from '@/hooks/shared/game-state/useBaseGame';
import { useGameTypeStore } from '@/lib/stores/gameTypeStore';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import { PHONICS_PROMPTS } from '@/lib/constants/gameData/phonics';
import type { BaseGameItem } from '@/lib/types/core/base';

const DIFFICULTY_BASE_COUNT: Record<string, number> = { easy: 3, medium: 4, hard: 6 };

/**
 * phonics: the cards are letters, the child hears "which letter does <word> start with?".
 * Letters that sound alike share a group and never appear in the same round.
 */
export function usePhonicsGame(): ReturnType<typeof useBaseGame> {
  const items = (useGameTypeStore((s) => s.gameItems) as BaseGameItem[]) ?? [];
  const { difficulty } = useGameDifficulty();
  return useBaseGame({
    gameType: 'phonics',
    items,
    pronunciations: PHONICS_PROMPTS,
    gameConstants: { BASE_COUNT: DIFFICULTY_BASE_COUNT[difficulty] ?? 4, INCREMENT: 1, LEVEL_THRESHOLD: 3 },
    uniqueByField: 'group',
  });
}
