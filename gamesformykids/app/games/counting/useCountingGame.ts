'use client';

import { CountingChallenge, CountingGameState } from "@/lib/types/games";
import { BaseGameItem } from "@/lib/types/core/base";
import { speakHebrew } from "@/lib/utils/speech/enhancedSpeechUtils";
import { useGameAudio } from "@/hooks/shared/audio/useGameAudio";
import { getRandomItem } from "@/lib/utils/game/gameUtils";
import { shuffle } from "@/lib/utils";
import { COUNTING_GAME_CONSTANTS } from "@/lib/constants";
import { useCountingChallengeStore } from "@/lib/stores/countingChallengeStore";
import { useNumericQuizRuntime } from "@/hooks/games/useNumericQuizRuntime";
import { useGameTypeStore } from "@/lib/stores/gameTypeStore";
import { COUNTING_ITEMS as FALLBACK_ITEMS } from "@/lib/constants/gameData/counting";
import { useGameDifficulty } from "@/lib/stores/gameDifficultyStore";
import { cardDifficultyConstants } from "@/hooks/shared/game-state/baseGameHelpers";

// ---------------------------------------------------------------------------
// Pure helpers (defined outside hook — stable references, no closures)
// ---------------------------------------------------------------------------

/** `baseCount`: the largest count in the first rounds — 3/4/6 by the start screen's difficulty, like the card games. */
export function getMaxCount(level: number, baseCount: number = COUNTING_GAME_CONSTANTS.BASE_COUNT): number {
  return Math.min(
    baseCount +
      Math.floor((level - 1) / COUNTING_GAME_CONSTANTS.LEVEL_THRESHOLD) *
        COUNTING_GAME_CONSTANTS.INCREMENT,
    15,
  );
}

export function generateCountingChallenge(level: number, items: BaseGameItem[], baseCount?: number): CountingChallenge {
  const maxCount = getMaxCount(level, baseCount);
  const count = Math.floor(Math.random() * maxCount) + 1;
  const item = getRandomItem(items.length > 0 ? items : FALLBACK_ITEMS);
  return {
    emojis: (item.emoji ?? '⭐').repeat(count),
    answer: count,
    itemName: item.hebrew,
    itemPlural: item.plural ?? item.hebrew,
    emoji: item.emoji ?? '⭐',
  };
}

function generateCountingOptions(correctAnswer: number, level: number, baseCount?: number): number[] {
  const maxCount = getMaxCount(level, baseCount);
  const allNumbers = Array.from({ length: maxCount }, (_, i) => i + 1);
  const incorrect = shuffle(allNumbers.filter(n => n !== correctAnswer)).slice(0, 3);
  return shuffle([...incorrect, correctAnswer]);
}

function toChallengeItem(challenge: CountingChallenge): BaseGameItem {
  return {
    name: String(challenge.answer),
    hebrew: `כמה ${challenge.itemPlural} יש?`,
    english: `How many ${challenge.itemPlural}?`,
    emoji: challenge.emoji,
    color: '#06b6d4',
  };
}

function toOptionItem(n: number): BaseGameItem {
  return { name: String(n), hebrew: String(n), english: String(n), emoji: '', color: '#06b6d4' };
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useCountingGame() {
  const { speechEnabled } = useGameAudio();
  const { difficulty } = useGameDifficulty();
  const baseCount = cardDifficultyConstants(difficulty).BASE_COUNT;
  const storeItems = useGameTypeStore((s) => s.gameItems) as BaseGameItem[];
  // Use store items loaded server-side; fall back to the constant if store is empty.
  const items = storeItems.length > 0 ? storeItems : FALLBACK_ITEMS;

  const speakCountingQuestion = async (challenge: CountingChallenge): Promise<void> => {
    if (!speechEnabled) return;
    try {
      await speakHebrew(`כַּמָּה ${challenge.itemPlural} יֵשׁ?`);
    } catch (error) {
      console.error("שגיאה בהשמעת השאלה:", error);
    }
  };

  const { gameState, startGame, handleNumberClick, handleItemClick, speakItemName, resetGame, currentAccuracy } =
    useNumericQuizRuntime<CountingChallenge>({
      gameType: 'counting',
      generateChallenge: (level) => generateCountingChallenge(level, items, baseCount),
      generateOptions: (answer, level) => generateCountingOptions(answer, level, baseCount),
      speakQuestion: speakCountingQuestion,
      toChallengeItem,
      toOptionItem,
      onChallengeChange: (challenge) => useCountingChallengeStore.getState().setChallenge(challenge),
    });

  return {
    // For the dedicated app/games/counting/page.tsx
    gameState: gameState as CountingGameState,
    speakQuestion: () =>
      gameState.currentChallenge ? speakCountingQuestion(gameState.currentChallenge) : Promise.resolve(),
    startGame,
    handleNumberClick,
    resetGame,
    // For the universal UltimateGamePage / GameLogicSync
    handleItemClick,
    speakItemName,
    hints: [] as string[],
    hasMoreHints: false,
    showNextHint: () => {},
    currentAccuracy,
  };
}
