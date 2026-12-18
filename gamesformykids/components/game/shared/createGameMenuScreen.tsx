'use client';

import MenuScreen from './MenuScreen';
import { DifficultyPicker } from './DifficultyPicker';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import type { DifficultyLevel } from '@/lib/types/games/base';

interface GameMenuScreenConfig {
  emoji: string;
  title: string;
  description: string;
  gradientClass: string;
  buttonClass?: string;
  startLabel?: string;
  hint?: string;
  animateEmoji?: boolean;
  /** Shows the difficulty picker; the hint follows the chosen level. */
  difficultyHint?: (difficulty: DifficultyLevel) => string;
}

export function createGameMenuScreen(
  config: GameMenuScreenConfig,
  useGameHook: () => { startGame: () => void; best?: number },
) {
  const { difficultyHint, ...card } = config;
  function GameMenuScreen() {
    const { startGame, best } = useGameHook();
    const { difficulty } = useGameDifficulty();
    return (
      <MenuScreen
        {...card}
        hint={difficultyHint ? difficultyHint(difficulty) : card.hint}
        onStart={startGame}
        best={best}
      >
        {difficultyHint && <DifficultyPicker />}
      </MenuScreen>
    );
  }
  GameMenuScreen.displayName = `GameMenuScreen(${config.title})`;
  return GameMenuScreen;
}
