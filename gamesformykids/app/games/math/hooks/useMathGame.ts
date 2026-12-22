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
import { countNoun, type CountableNoun } from "@/lib/utils/speech/hebrewCount";
import { useGameDifficulty } from "@/lib/stores/gameDifficultyStore";
import type { DifficultyLevel } from "@/lib/types/games/base";

// ---------------------------------------------------------------------------
// Pure helpers (defined outside hook — stable references, no closures)
// ---------------------------------------------------------------------------

/** The start screen's difficulty: the largest number in the first exercises (it grows with the level). */
const BASE_MAX_BY_DIFFICULTY: Record<DifficultyLevel, number> = {
  easy: 3,
  medium: MATH_GAME_CONSTANTS.BASE_MAX_NUMBER,
  hard: 10,
};

export function getMaxNumber(level: number, baseMax: number = MATH_GAME_CONSTANTS.BASE_MAX_NUMBER): number {
  return Math.min(
    baseMax +
      Math.floor((level - 1) / MATH_GAME_CONSTANTS.LEVEL_THRESHOLD) *
        MATH_GAME_CONSTANTS.NUMBER_INCREMENT,
    MATH_GAME_CONSTANTS.ABSOLUTE_MAX_NUMBER,
  );
}

export function generateMathChallenge(level: number, baseMax?: number): MathChallenge {
  const maxNumber = getMaxNumber(level, baseMax);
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

function generateMathOptions(correctAnswer: number, level: number, baseMax?: number): number[] {
  const maxNumber = getMaxNumber(level, baseMax);
  const allNumbers = Array.from({ length: maxNumber + 5 }, (_, i) => i);
  const incorrectNumbers = allNumbers.filter(n => n !== correctAnswer);

  const close = incorrectNumbers.filter(n => Math.abs(n - correctAnswer) <= 3 && n >= 0);
  const pool = close.length >= 3
    ? shuffle(close)
    : shuffle([...close, ...incorrectNumbers.filter(n => n >= 0)]);

  return shuffle([...pool.slice(0, 3), correctAnswer]);
}

/** MATH_ITEMS as spoken nouns, keyed by plural — for TTS only (the cards show them plain). */
const SPOKEN_NOUNS: Record<string, CountableNoun> = {
  'תפוחים': { one: 'תַּפּוּחַ', many: 'תַּפּוּחִים', feminine: false },
  'כוכבים': { one: 'כּוֹכָב', many: 'כּוֹכָבִים', feminine: false },
  'כלבים': { one: 'כֶּלֶב', many: 'כְּלָבִים', feminine: false },
  'בלונים': { one: 'בָּלוֹן', many: 'בָּלוֹנִים', feminine: false },
  'סוכריות': { one: 'סֻכָּרִיָּה', many: 'סֻכָּרִיּוֹת', feminine: true },
  'פרפרים': { one: 'פַּרְפַּר', many: 'פַּרְפָּרִים', feminine: false },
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
  const { difficulty } = useGameDifficulty();
  const baseMax = BASE_MAX_BY_DIFFICULTY[difficulty] ?? MATH_GAME_CONSTANTS.BASE_MAX_NUMBER;

  const speakMathQuestion = async (challenge: MathChallenge): Promise<void> => {
    if (!speechEnabled) return;
    try {
      const operationText = challenge.operator === '+' ? 'וְעוֹד' : 'פָּחוֹת';
      const noun = SPOKEN_NOUNS[challenge.itemPlural]
        ?? { one: challenge.itemName, many: challenge.itemPlural, feminine: false };
      const finished = await speakHebrew(
        `${countNoun(challenge.operand1, noun)} ${operationText} ${countNoun(challenge.operand2, noun)}, `,
        { interrupt: true },
      );
      // Cut off (the child already answered) — don't ask the old question again.
      if (!finished) return;
      await delay(500);
      // Not an interrupt: if feedback started during the pause, it wins.
      await speakHebrew(`כַּמָּה ${noun.many} יֵשׁ?`);
    } catch (error) {
      console.error("שגיאה בהשמעת השאלה:", error);
    }
  };

  const { gameState, startGame, handleNumberClick, handleItemClick, speakItemName, resetGame, currentAccuracy } =
    useNumericQuizRuntime<MathChallenge>({
      gameType: 'math',
      generateChallenge: (level) => generateMathChallenge(level, baseMax),
      generateOptions: (answer, level) => generateMathOptions(answer, level, baseMax),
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
