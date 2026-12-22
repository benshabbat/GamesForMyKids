'use client';

import { useBaseGame } from "@/hooks/shared/game-state/useBaseGame";
import { BaseGameItem, GameType } from "@/lib/types/core/base";
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import { isPhotoCardGame } from "@/lib/constants/ui/photoCardGameTypes";

const DIFFICULTY_BASE_COUNT: Record<string, number> = { easy: 3, medium: 4, hard: 6 };

/**
 * @param customAudio plays something else in place of saying the item's name (the sound games
 * play a recording of the item itself).
 */
export function useGenericGame(
  items: BaseGameItem[],
  gameType: GameType,
  customAudio?: (itemName: string) => Promise<void>,
) {
  const { difficulty } = useGameDifficulty();
  // Each card carries its own pointed spelling; TTS reads that, or the plain word.
  const pronunciations = items.reduce<Record<string, string>>((acc, item) => {
    acc[item.name] = item.hebrewNikud ?? item.hebrew;
    return acc;
  }, {});

  return useBaseGame({
    gameType,
    items,
    pronunciations,
    gameConstants: {
      BASE_COUNT: DIFFICULTY_BASE_COUNT[difficulty] ?? 4,
      INCREMENT: 1,
      LEVEL_THRESHOLD: 3,
    },
    // Emoji cards hide the Hebrew label, so two cards with the same emoji in one
    // round would be indistinguishable. Photo cards show a picture instead.
    distinctVisuals: !isPhotoCardGame(gameType),
    ...(customAudio && { customAudio }),
  });
}
