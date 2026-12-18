"use client";

/**
 * ===============================================
 * GameCardMap - מיפוי קומפוננטי Cards לכל סוג משחק
 * ===============================================
 */

import { ComponentType } from 'react';
import { GameType } from '@/lib/types/core/base';
import { GameItemCardProps } from '@/lib/types/components/cards';
import UnifiedCard from './cards/UnifiedCard';
import MathGameCard from './cards/MathGameCard';
import FlagsGameCard from './cards/FlagsGameCard';
import GeographyGameCard from './cards/GeographyGameCard';
import GeographyTextCard from './cards/GeographyTextCard';
import { createPhotoCard } from './cards/PhotoGameCard';

// Counting options are bare numbers (no emoji), so the default picture-only
// card would be blank: show the numeral instead.
const CountingGameCard = (props: GameItemCardProps) => <MathGameCard {...props} showEmojis={false} />;

// Generic card component that works for all game types.
// showHebrew is false so the answer label is NOT shown on the card —
// the child must recognise the visual, not read the text.
const DefaultGameCard = ({ item, onClick }: GameItemCardProps) => (
  <UnifiedCard
    item={item}
    onClick={() => onClick(item)}
    variant="advanced"
    showHebrew={false}
  />
);

/**
 * מיפוי של כל סוגי המשחקים לקומפוננט Card המתאים
 * DRY Principle: כל המשחקים משתמשים באותו קומפוננט בסיס
 */
export const GameCardMap: Partial<Record<GameType, ComponentType<GameItemCardProps>>> = {
  animals: DefaultGameCard,
  fruits: DefaultGameCard,
  vegetables: DefaultGameCard,
  colors: DefaultGameCard,
  shapes: DefaultGameCard,
  numbers: DefaultGameCard,
  letters: DefaultGameCard,
  'colored-shapes': DefaultGameCard,
  professions: DefaultGameCard,
  vehicles: DefaultGameCard,
  house: DefaultGameCard,
  tools: DefaultGameCard,
  instruments: DefaultGameCard,
  clothing: DefaultGameCard,
  space: DefaultGameCard,
  weather: DefaultGameCard,
  transport: DefaultGameCard,
  'smells-tastes': DefaultGameCard,
  counting: CountingGameCard,
  math: MathGameCard,
  memory: DefaultGameCard,
  emotions: DefaultGameCard,
  bubbles: DefaultGameCard,
  puzzles: DefaultGameCard,
  building: DefaultGameCard,
  tetris: DefaultGameCard,
  // משחקים חדשים
  sports: DefaultGameCard,
  kitchen: DefaultGameCard,
  'body-parts': DefaultGameCard,
  family: DefaultGameCard,
  dinosaurs: createPhotoCard('dinosaurs'),
  // משחקים נוספים חדשים
  'world-food': DefaultGameCard,
  recycling: DefaultGameCard,
  medicine: DefaultGameCard,
  'nature-sounds': DefaultGameCard,
  'seasons-holidays': DefaultGameCard,
  'shopping-money': DefaultGameCard,
  'road-safety': DefaultGameCard,
  // 6 משחקים חדשים נוספים
  'ocean-life': DefaultGameCard,
  'garden-plants': DefaultGameCard,
  'magic-fairy-tales': DefaultGameCard,
  'circus-show': DefaultGameCard,
  // 6 משחקים טכנולוגיים חדשים
  'virtual-reality': DefaultGameCard,
  'new-professions': DefaultGameCard,
  'advanced-weather': DefaultGameCard,
  'advanced-colors': DefaultGameCard,
  'jewish-holidays': DefaultGameCard,
  'logic-games': DefaultGameCard,
  // 6 משחקים חדשניים יוצאי דופן
  'sound-imitation': DefaultGameCard,
  'body-movements': DefaultGameCard,
  'touch-senses': DefaultGameCard,
  'emotional-social': DefaultGameCard,
  'time-clock': DefaultGameCard,
  'climate-planet': DefaultGameCard,
  // 6 משחקים כיפיים חדשים
  'birds': DefaultGameCard,
  'bugs-insects': DefaultGameCard,
  'superheroes': DefaultGameCard,
  'art-craft': DefaultGameCard,
  'camping': DefaultGameCard,
  'fairy-tale-chars': DefaultGameCard,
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
  'days-of-week': DefaultGameCard,
  'months-of-year': DefaultGameCard,
  'ordinals': DefaultGameCard,
  'spatial-concepts': DefaultGameCard,
  'number-words': DefaultGameCard,
  'visual-opposites': DefaultGameCard,
  'english-cards': DefaultGameCard,
  'coins-match': DefaultGameCard,
  'personal-safety': DefaultGameCard,
};

/**
 * Photo card components available for the "real photos" toggle.
 * Only includes games that have photo data in photoCardConfigs.
 */
export const REAL_PHOTO_CARD_MAP: Partial<Record<GameType, ComponentType<GameItemCardProps>>> = {
  animals: createPhotoCard('animals'),
  fruits: createPhotoCard('fruits'),
};

