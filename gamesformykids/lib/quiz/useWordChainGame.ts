'use client';
import { useState, useCallback, useRef } from 'react';
import { WORD_BANK, WORD_INDEX, getLastLetter } from './data/word-chain';
import { shuffle } from '@/lib/utils';

type Phase = 'menu' | 'playing' | 'result';

/** What the child picked wrong, and the word(s) that would have been right. */
export interface WordChainMistake {
  picked: string;
  correct: string[];
  letter: string;
}

const CHAIN_GOAL = 10;
// New words replace the old ones under the child's finger right after a correct pick:
// a tap this soon after is the second half of a double tap, not a choice.
const TAP_GUARD_MS = 400;

/** The word's first letter (nikud follows it, so it is the first character) — as WORD_INDEX keys it. */
const firstLetter = (word: string) => word[0] ?? '';

function pickChoicesFor(word: string): string[] | null {
  const last = getLastLetter(word);
  const valid = WORD_INDEX[last] ?? [];
  if (valid.length === 0) return null;

  const correct = shuffle(valid)[0];
  if (!correct) return null;
  // A distractor must not start with the needed letter, or it would be a second right answer.
  const distractors = shuffle(WORD_BANK.filter(w => firstLetter(w) !== last && w !== word)).slice(0, 3);
  if (distractors.length < 3) return null;
  return shuffle([correct, ...distractors]);
}

export function useWordChainGame() {
  const [phase, setPhase]         = useState<Phase>('menu');
  const [chain, setChain]         = useState<string[]>([]);
  const [currentWord, setCurrentWord] = useState('');
  const [choices, setChoices]     = useState<string[]>([]);
  const [score, setScore]         = useState(0);
  const [mistake, setMistake]     = useState<WordChainMistake | null>(null);
  const lockedUntilRef = useRef(0);

  const lastLetter = currentWord ? getLastLetter(currentWord) : '';

  const startGame = useCallback(() => {
    const candidates = WORD_BANK.filter(w => {
      const last = getLastLetter(w);
      return (WORD_INDEX[last]?.length ?? 0) > 0;
    });
    const starting = shuffle(candidates)[0];
    if (!starting) return;
    const initialChoices = pickChoicesFor(starting);
    if (!initialChoices) return;
    lockedUntilRef.current = 0;
    setChain([starting]);
    setCurrentWord(starting);
    setChoices(initialChoices);
    setScore(0);
    setMistake(null);
    setPhase('playing');
  }, []);

  const selectAnswer = useCallback((choice: string) => {
    if (phase !== 'playing' || Date.now() < lockedUntilRef.current) return;
    const last = getLastLetter(currentWord);
    const isCorrect = firstLetter(choice) === last;

    if (!isCorrect) {
      setMistake({ picked: choice, correct: choices.filter(c => firstLetter(c) === last), letter: last });
      setPhase('result');
      return;
    }

    const newChain = [...chain, choice];
    const newScore = score + 1;
    setChain(newChain);
    setScore(newScore);

    if (newScore >= CHAIN_GOAL) {
      setPhase('result');
      return;
    }

    const nextChoices = pickChoicesFor(choice);
    if (!nextChoices) {
      // dead end — treat as win since they got here correctly
      setPhase('result');
      return;
    }
    lockedUntilRef.current = Date.now() + TAP_GUARD_MS;
    setCurrentWord(choice);
    setChoices(nextChoices);
  }, [phase, currentWord, chain, choices, score]);

  const restart = useCallback(() => {
    setPhase('menu');
    setChain([]);
    setCurrentWord('');
    setChoices([]);
    setScore(0);
    setMistake(null);
  }, []);

  return { phase, chain, currentWord, lastLetter, choices, score, mistake, startGame, selectAnswer, restart };
}
