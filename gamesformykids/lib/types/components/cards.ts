/**
 * ===============================================
 * טיפוסים לקומפוננטות Cards - Clean Code & SOLID
 * ===============================================
 */

import { BaseGameItem } from '../core/base';
import { ColorItem } from '../games/items';

/**
 * פריט צורה צבעונית - עקרון Interface Segregation
 */
export interface ColoredShapeItem {
  readonly name: string;
  readonly hebrew: string;
  readonly english: string;
  readonly plural?: string;
  readonly emoji: string;
  readonly color: string;
  readonly sound?: number[];
  readonly shape: string;
  readonly shapeHebrew: string;
  readonly svg: string;
  readonly value: string;
  readonly tailwindClass?: string;
}

// ===== SOLID Principle: Open/Closed =====

/**
 * טייפ union למיני פריטים - עקרון Open/Closed
 * ניתן להוסיף טייפים חדשים מבלי לשנות קוד קיים
 */
export type GameItemType = BaseGameItem | ColorItem | ColoredShapeItem;

/**
 * כרטיס תשובה במשחק (GameCardMap): הפריט ופעולת הלחיצה
 */
export interface GameItemCardProps {
  item: BaseGameItem;
  onClick: (item: BaseGameItem) => void;
}

// ===== GRID COMPONENTS =====

/**
 * רשת כרטיסי משחק
 */
export interface GameCardGridProps<T extends GameItemType> {
  items: T[];
  currentChallenge?: T | null;

  // Layout options
  gridCols?: number | string;
  maxWidth?: string;
  gap?: string;

  // Comparison and rendering
  compareKey?: keyof T;
  renderCustomCard: (item: T, isCorrect: boolean) => React.ReactNode;
  focusedIdx?: number;
}
