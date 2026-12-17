/**
 * ===============================================
 * טיפוסים לContext של משחק זיכרון
 * ===============================================
 */

import { AnimalData } from "@/lib/types/games";
import type { DifficultyLevel } from '@/lib/types/games/base';

export type { DifficultyLevel };

export interface MemoryCard {
  id: number;
  animal: AnimalData;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameStats {
  moves: number;
  score: number;
  perfectMatches: number;
  streak: number;
}

export type MemoryPhase = 'menu' | 'playing' | 'won' | 'timeout';

// Context

