'use client';

import { useState } from 'react';
import { useTimeout } from '@/hooks/shared/useTimeout';
import { speakHebrew } from '@/lib/utils/speech/speaker';
import { randInt } from '@/lib/utils';
import { DICE_TYPES, type DiceType } from './diceData';

/** How long the dice spin before the result is shown and spoken. */
const ROLL_DURATION_MS = 600;

/**
 * Dice state and rules: which die and how many, the roll itself (spin, pick
 * faces, speak them), and the sum for number dice. Results are face indexes
 * into `dice.faces`.
 */
export function useDiceGame() {
  const [activeType, setActiveType] = useState<DiceType>('numbers');
  const [count, setCount] = useState(1);
  const [results, setResults] = useState<number[]>([]);
  const [rolling, setRolling] = useState(false);
  // Cancelled on unmount: leaving mid-roll must not let the roll finish and speak on another page.
  const rollTimer = useTimeout();

  const roll = () => {
    if (rolling) return;
    setRolling(true);

    rollTimer.set(() => {
      const dice = DICE_TYPES[activeType];
      const newResults = Array.from({ length: count }, () => randInt(0, dice.faces.length - 1));
      setResults(newResults);
      setRolling(false);

      speakHebrew(`קִבַּלְתָּ: ${newResults.map((i) => dice.tts[i]).join('. ')}`, { interrupt: true });
    }, ROLL_DURATION_MS);
  };

  // The roll result is computed for the type/count at roll time — they can't change mid-roll.
  const selectType = (type: DiceType) => {
    if (rolling) return;
    setActiveType(type);
    setResults([]);
  };

  const selectCount = (n: number) => {
    if (rolling) return;
    setCount(n);
    setResults([]);
  };

  const sum = activeType === 'numbers'
    ? results.reduce((acc, i) => acc + (i + 1), 0)
    : null;

  return {
    activeType,
    dice: DICE_TYPES[activeType],
    count,
    results,
    rolling,
    sum,
    roll,
    selectType,
    selectCount,
  };
}
