"use client";

/**
 * ===============================================
 * GameCardMap - מיפוי קומפוננטי Cards לכל סוג משחק
 * ===============================================
 */

import { ComponentType } from 'react';
import { GameType } from '@/lib/types/core/base';
import { GameItemCardProps } from '@/lib/types/components/cards';
import EmojiGameCard from './cards/EmojiGameCard';
import MathGameCard, { CountingGameCard } from './cards/MathGameCard';
import { FlagsGameCard, GeographyGameCard, GeographyTextCard } from './cards/GeographyCards';
import { createPhotoCard } from './cards/PhotoGameCard';
import LetterGameCard from './cards/LetterGameCard';

/**
 * מיפוי של כל סוגי המשחקים לקומפוננט Card המתאים
 * DRY Principle: כל המשחקים משתמשים באותו קומפוננט בסיס
 */
export const GameCardMap: Partial<Record<GameType, ComponentType<GameItemCardProps>>> = {
  animals: EmojiGameCard,
  fruits: EmojiGameCard,
  vegetables: EmojiGameCard,
  colors: EmojiGameCard,
  shapes: EmojiGameCard,
  numbers: EmojiGameCard,
  letters: EmojiGameCard,
  phonics: LetterGameCard,
  'colored-shapes': EmojiGameCard,
  professions: EmojiGameCard,
  vehicles: EmojiGameCard,
  house: EmojiGameCard,
  tools: EmojiGameCard,
  instruments: EmojiGameCard,
  clothing: EmojiGameCard,
  space: EmojiGameCard,
  weather: EmojiGameCard,
  transport: EmojiGameCard,
  'smells-tastes': EmojiGameCard,
  counting: CountingGameCard,
  math: MathGameCard,
  memory: EmojiGameCard,
  emotions: EmojiGameCard,
  bubbles: EmojiGameCard,
  puzzles: EmojiGameCard,
  building: EmojiGameCard,
  tetris: EmojiGameCard,
  // משחקים חדשים
  sports: EmojiGameCard,
  kitchen: EmojiGameCard,
  'body-parts': EmojiGameCard,
  family: EmojiGameCard,
  dinosaurs: createPhotoCard('dinosaurs'),
  // משחקים נוספים חדשים
  'world-food': EmojiGameCard,
  recycling: EmojiGameCard,
  medicine: EmojiGameCard,
  'nature-sounds': EmojiGameCard,
  'seasons-holidays': EmojiGameCard,
  'shopping-money': EmojiGameCard,
  'road-safety': EmojiGameCard,
  // 6 משחקים חדשים נוספים
  'ocean-life': EmojiGameCard,
  'garden-plants': EmojiGameCard,
  'magic-fairy-tales': EmojiGameCard,
  'circus-show': EmojiGameCard,
  // 6 משחקים טכנולוגיים חדשים
  'virtual-reality': EmojiGameCard,
  'new-professions': EmojiGameCard,
  'advanced-weather': EmojiGameCard,
  'advanced-colors': EmojiGameCard,
  'jewish-holidays': EmojiGameCard,
  'logic-games': EmojiGameCard,
  // 6 משחקים חדשניים יוצאי דופן
  'sound-imitation': EmojiGameCard,
  'body-movements': EmojiGameCard,
  'touch-senses': EmojiGameCard,
  'emotional-social': EmojiGameCard,
  'time-clock': EmojiGameCard,
  'climate-planet': EmojiGameCard,
  // 6 משחקים כיפיים חדשים
  'birds': EmojiGameCard,
  'bugs-insects': EmojiGameCard,
  'superheroes': EmojiGameCard,
  'art-craft': EmojiGameCard,
  'camping': EmojiGameCard,
  'fairy-tale-chars': EmojiGameCard,
  // משחקי גיאוגרפיה
  'flags': FlagsGameCard,
  'geography-flags':      GeographyGameCard,
  'geography-capitals':   GeographyTextCard,
  'geography-continents': GeographyTextCard,
  // משחקי תמונות / לוגואים — נוצרים דינמית מ-createPhotoCard
  'soccer-logos': createPhotoCard('soccer-logos'),
  'car-brands': createPhotoCard('car-brands'),
  'world-landmarks': createPhotoCard('world-landmarks'),
  'solar-system': createPhotoCard('solar-system'),
  'famous-paintings': createPhotoCard('famous-paintings'),
  'tech-logos': createPhotoCard('tech-logos'),
  'dog-breeds': createPhotoCard('dog-breeds'),
  'cat-breeds': createPhotoCard('cat-breeds'),
  'nba-teams': createPhotoCard('nba-teams'),
  'exotic-birds': createPhotoCard('exotic-birds'),
  'butterflies': createPhotoCard('butterflies'),
  'days-of-week': EmojiGameCard,
  'months-of-year': EmojiGameCard,
  'ordinals': EmojiGameCard,
  'spatial-concepts': EmojiGameCard,
  'number-words': EmojiGameCard,
  'visual-opposites': EmojiGameCard,
  'english-cards': EmojiGameCard,
  'coins-match': EmojiGameCard,
  'personal-safety': EmojiGameCard,
};

/**
 * Photo card components available for the "real photos" toggle.
 * Only includes games that have photo data in photoCardConfigs.
 */
export const REAL_PHOTO_CARD_MAP: Partial<Record<GameType, ComponentType<GameItemCardProps>>> = {
  animals: createPhotoCard('animals'),
  fruits: createPhotoCard('fruits'),
};

