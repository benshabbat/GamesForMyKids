import { BaseGameItem, GameType } from '../../core/base';

interface GameConstants {
  readonly BASE_COUNT: number;
  readonly INCREMENT: number;
  readonly LEVEL_THRESHOLD: number;
  /** Answer cards per round; defaults to GAME_CONSTANTS.OPTIONS_COUNT. */
  readonly OPTIONS_COUNT?: number;
}

export interface UseGameOptionsProps {
  readonly allItems: readonly BaseGameItem[];
  readonly level: number;
  readonly baseCount?: number;
  readonly increment?: number;
  readonly levelThreshold?: number;
  /** Answer cards per round (the correct one included); defaults to GAME_CONSTANTS.OPTIONS_COUNT. */
  readonly optionsCount?: number;
  /** When set, options are deduplicated so each wrong answer has a unique value for this field. */
  readonly uniqueByField?: keyof BaseGameItem;
  /**
   * When true, a wrong answer never shows the same emoji (+ digit) as the correct
   * card. Needed for emoji cards that hide the Hebrew label; not for photo cards,
   * whose emoji is only a fallback.
   */
  readonly distinctVisuals?: boolean;
}

export interface UseBaseGameConfig {
  readonly gameType: GameType;
  readonly items: readonly BaseGameItem[];
  readonly pronunciations: Readonly<Record<string, string>>;
  readonly gameConstants: GameConstants;
  readonly customAudio?: (itemName: string) => Promise<void>;
  /** When set, options are deduplicated by this field (passed to useGameOptions). */
  readonly uniqueByField?: keyof BaseGameItem;
  /** Passed to useGameOptions — see UseGameOptionsProps.distinctVisuals. */
  readonly distinctVisuals?: boolean;
}
