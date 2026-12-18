'use client';

import { MathChallenge } from "@/lib/types";
import { BaseGameItem } from "@/lib/types/core/base";
import { speakHebrew } from "@/lib/utils/speech/enhancedSpeechUtils";
import { useGameAudio } from "@/hooks/shared/audio/useGameAudio";
import { delay, getRandomItem } from "@/lib/utils/game/gameUtils";
import { shuffle } from "@/lib/utils";
import { MATH_GAME_CONSTANTS } from "@/lib/constants";
import { useMathChallengeStore } from "@/lib/stores/mathChallengeStore";
import { useNumericQuizRuntime } from "@/hooks/games/useNumericQuizRuntime";
import { MATH_ITEMS } from "@/lib/constants/gameData/math";

// ---------------------------------------------------------------------------
// Pure helpers (defined outside hook — stable references, no closures)
// ---------------------------------------------------------------------------

function getMaxNumber(level: number): number {
  return Math.min(
    MATH_GAME_CONSTANTS.BASE_MAX_NUMBER +
      Math.floor((level - 1) / MATH_GAME_CONSTANTS.LEVEL_THRESHOLD) *
        MATH_GAME_CONSTANTS.NUMBER_INCREMENT,
    MATH_GAME_CONSTANTS.ABSOLUTE_MAX_NUMBER,
  );
}

function generateMathChallenge(level: number): MathChallenge {
  const maxNumber = getMaxNumber(level);
  const item = getRandomItem(MATH_ITEMS);

  const isAddition = level < 3 || Math.random() < 0.5;
  const operator: '+' | '-' = isAddition ? '+' : '-';

  let operand1: number;
  let operand2: number;
  let answer: number;

  if (isAddition) {
    operand1 = Math.floor(Math.random() * (maxNumber - 1)) + 1;
    operand2 = Math.floor(Math.random() * (maxNumber - operand1)) + 1;
    answer = operand1 + operand2;
  } else {
    answer = Math.floor(Math.random() * maxNumber) + 1;
    operand2 = Math.floor(Math.random() * answer) + 1;
    operand1 = answer + operand2;
  }

  return {
    operand1, operand2, operator, answer,
    question: `${operand1} ${operator} ${operand2} = ?`,
    itemName: item.name, itemPlural: item.plural, emoji: item.emoji,
  };
}

function generateMathOptions(correctAnswer: number, level: number): number[] {
  const maxNumber = getMaxNumber(level);
  const allNumbers = Array.from({ length: maxNumber + 5 }, (_, i) => i);
  const incorrectNumbers = allNumbers.filter(n => n !== correctAnswer);

  const close = incorrectNumbers.filter(n => Math.abs(n - correctAnswer) <= 3 && n >= 0);
  const pool = close.length >= 3
    ? shuffle(close)
    : shuffle([...close, ...incorrectNumbers.filter(n => n >= 0)]);

  return shuffle([...pool.slice(0, 3), correctAnswer]);
}

/** Pointed plurals of MATH_ITEMS, for TTS only (the cards show them plain). */
const PLURAL_NIKUD: Record<string, string> = {
  'תפוחים': 'תַּפּוּחִים', 'כוכבים': 'כּוֹכָבִים', 'כלבים': 'כְּלָבִים',
  'בלונים': 'בָּלוֹנִים', 'סוכריות': 'סֻכָּרִיּוֹת', 'פרפרים': 'פַּרְפָּרִים',
};

function toChallengeItem(challenge: MathChallenge): BaseGameItem {
  return { name: String(challenge.answer), hebrew: challenge.question, english: challenge.question, emoji: challenge.emoji, color: '#FF7043' };
}

function toOptionItem(n: number): BaseGameItem {
  return { name: String(n), hebrew: String(n), english: String(n), emoji: '🔢', color: '#FF7043' };
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useMathGame() {
  const { speechEnabled } = useGameAudio();

  const speakMathQuestion = async (challenge: MathChallenge): Promise<void> => {
    if (!speechEnabled) return;
    try {
      const operationText = challenge.operator === '+' ? 'וְעוֹד' : 'פָּחוֹת';
      const plural = PLURAL_NIKUD[challenge.itemPlural] ?? challenge.itemPlural;
      await speakHebrew(`${challenge.operand1} ${plural} ${operationText} ${challenge.operand2} ${plural}, `, { interrupt: true });
      await delay(500);
      await speakHebrew(`כַּמָּה ${plural} יֵשׁ?`, { interrupt: true });
    } catch (error) {
      console.error("שגיאה בהשמעת השאלה:", error);
    }
  };

  const { gameState, startGame, handleNumberClick, handleItemClick, speakItemName, resetGame, currentAccuracy } =
    useNumericQuizRuntime<MathChallenge>({
      gameType: 'math',
      generateChallenge: generateMathChallenge,
      generateOptions: generateMathOptions,
      speakQuestion: speakMathQuestion,
      toChallengeItem,
      toOptionItem,
      onChallengeChange: (challenge) => useMathChallengeStore.getState().setChallenge(challenge),
    });

  return {
    // For the dedicated app/games/math/page.tsx
    gameState,
    speakQuestion: () =>
      gameState.currentChallenge ? speakMathQuestion(gameState.currentChallenge) : Promise.resolve(),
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
