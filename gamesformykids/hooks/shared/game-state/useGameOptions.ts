'use client';

import { useMemo } from "react";
import { BaseGameItem } from "@/lib/types/core/base";
import { UseGameOptionsProps } from "@/lib/types/hooks/game-state";
import {
  generateOptions as generateGameOptions,
  generateUniqueGroupOptions,
  generateVisuallyDistinctOptions,
  getRandomItem,
} from "@/lib/utils/game/gameUtils";
import { GAME_CONSTANTS } from "@/lib/constants";

/**
 * Hook לניהול אפשרויות משחק ובחירת אתגרים
 * מחזיר פריטים זמינים לפי רמה ופונקציות לבחירת אתגרים
 */
export function useGameOptions({
  allItems,
  level,
  baseCount = 4,
  increment = 1,
  levelThreshold = 3,
  uniqueByField,
  distinctVisuals = false,
}: UseGameOptionsProps) {
  
  const availableItems = useMemo(() => {
    const additionalItems = Math.floor((level - 1) / levelThreshold) * increment;
    const totalItems = Math.min(baseCount + additionalItems, allItems.length);
    return allItems.slice(0, totalItems);
  }, [allItems, level, baseCount, increment, levelThreshold]);

  /** A random item in play; never `previous` again straight away when there is another to ask. */
  const getRandomChallenge = (previous?: BaseGameItem | null) => {
    const others = previous ? availableItems.filter((item) => item.name !== previous.name) : availableItems;
    return getRandomItem(others.length > 0 ? others : availableItems);
  };

  const getOptionsForChallenge = (challenge: BaseGameItem) => {
    if (uniqueByField) {
      return generateUniqueGroupOptions(challenge, availableItems, GAME_CONSTANTS.OPTIONS_COUNT, uniqueByField);
    }
    if (distinctVisuals) {
      return generateVisuallyDistinctOptions(challenge, availableItems, GAME_CONSTANTS.OPTIONS_COUNT, 'name');
    }
    return generateGameOptions(challenge, availableItems, GAME_CONSTANTS.OPTIONS_COUNT, 'name');
  };

  return {
    availableItems,
    getRandomChallenge,
    getOptionsForChallenge,
  };
}
