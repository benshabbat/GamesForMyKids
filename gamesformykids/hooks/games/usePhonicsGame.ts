'use client';

import { useBaseGame } from '@/hooks/shared/game-state/useBaseGame';
import { useGameTypeStore } from '@/lib/stores/gameTypeStore';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import { PHONICS_PROMPTS } from '@/lib/constants/gameData/phonics';
import { cardDifficultyConstants } from '@/hooks/shared/game-state/baseGameHelpers';
import type { BaseGameItem } from '@/lib/types/core/base';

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
    gameConstants: cardDifficultyConstants(difficulty),
    uniqueByField: 'group',
  });
}
