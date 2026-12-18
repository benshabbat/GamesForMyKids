/**
 * ===============================================
 * טיפוסים לקומפוננטות Feedback
 * ===============================================
 */

import type { BaseGameItem } from '../core/base';
import type { UniversalGameContextValue } from '../contexts/universal-game';

interface Hint {
  id: string;
  text: string;
  type: 'tip' | 'warning' | 'info';
  priority: number;
}

export interface GameHintsProps {
  hints: Hint[];
  currentHintIndex?: number;
  showHints?: boolean;
  onHintChange?: (index: number) => void;
}

export interface TipsBoxProps {
  tips?: string[];
  currentTip?: number;
  autoRotate?: boolean;
  interval?: number;
  tip?: string; // For single tip compatibility
  description?: string; // For single tip compatibility
}

export interface SimpleGameInstructionsProps {
  title: string;
  instructions: string[];
  showSteps?: boolean;
  variant?: 'simple' | 'detailed';
}

/**
 * Props GameChallengeSection hands every challenge box: the round's item and
 * what the box needs from the game reader.
 */
export interface ChallengeBoxProps
  extends Pick<UniversalGameContextValue, 'config' | 'gameType' | 'speakItemName'> {
  readonly challenge: BaseGameItem;
}
