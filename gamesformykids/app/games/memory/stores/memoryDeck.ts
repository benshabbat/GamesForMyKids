/**
 * Pure deck building for the memory game — no React, no Zustand.
 */
import { shuffle } from '@/lib/utils';
import { createShuffledMemoryCards } from '@/lib/utils/game/gameUtils';
import { MEMORY_GAME_ANIMALS } from '@/lib/constants/gameData/natureData/animals';
import { MemoryCard } from '../types/memory';

export function buildMemoryDeck(pairs: number) {
  const shuffled = shuffle(MEMORY_GAME_ANIMALS);
  const animals = shuffled.slice(0, pairs);
  const genericCards = createShuffledMemoryCards(animals);
  const cards: MemoryCard[] = genericCards.map((card) => ({
    id: card.id,
    animal: card.item,
    isFlipped: card.isFlipped,
    isMatched: card.isMatched,
    timesFlipped: 0,
  }));
  return { animals, cards };
}
