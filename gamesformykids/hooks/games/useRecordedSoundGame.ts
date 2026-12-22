'use client';

import { useEffect } from "react";
import { useGenericGame } from "@/hooks/games/useGenericGame";
import { useGameTypeStore } from "@/lib/stores/gameTypeStore";
import { ITEM_SOUNDS } from "@/lib/constants/recordedSounds";
import { playSoundFile, preloadSoundFiles, stopSoundFile } from "@/lib/utils/audio/playSoundFile";
import type { BaseGameItem, GameType } from "@/lib/types/core/base";

/** Plays the item's recording; an item without one stays silent rather than saying its own answer. */
async function playItemSound(itemName: string): Promise<void> {
  const sound = ITEM_SOUNDS[itemName];
  if (sound) await playSoundFile(sound);
}

/**
 * A card game where the child hears the thing itself (a dog barking, rain) and picks its
 * picture: the generic card game, with the item's recording in place of its spoken name.
 */
const NO_ITEMS: BaseGameItem[] = [];

export function useRecordedSoundGame(gameType: GameType) {
  const items = (useGameTypeStore((s) => s.gameItems) as BaseGameItem[] | null) ?? NO_ITEMS;

  useEffect(() => {
    preloadSoundFiles(items.flatMap((item) => ITEM_SOUNDS[item.name]?.file ?? []));
  }, [items]);
  // A sound still playing must not run on into another page.
  useEffect(() => stopSoundFile, []);

  const game = useGenericGame(items, gameType, playItemSound);
  // …nor on into the start screen when the child finishes the game.
  const resetGame = () => {
    stopSoundFile();
    game.resetGame();
  };
  return { ...game, resetGame };
}
