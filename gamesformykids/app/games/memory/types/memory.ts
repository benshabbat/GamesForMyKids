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
  /** How many times this card has been turned face up (perfect-match detection). */
  timesFlipped?: number;
}

export interface GameStats {
  moves: number;
  score: number;
  /** Pairs matched at the first chance — when one of the two cards was just seen for the first time. */
  perfectMatches: number;
  streak: number;
  bestStreak: number;
}

export type MemoryPhase = 'menu' | 'playing' | 'won' | 'timeout';

// Context

