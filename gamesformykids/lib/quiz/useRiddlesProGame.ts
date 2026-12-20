'use client';
import { useState, useCallback, useRef, useMemo, useEffect } from 'react';
import { RIDDLES_PRO, type RiddlePro } from './data/riddles-pro';
import { speakHebrew, cancelSpeech } from '@/lib/utils/speech/enhancedSpeechUtils';
import { shuffle } from '@/lib/utils';
import { stripNikud } from '@/lib/utils/hebrewText';
import { useQuizSession } from './useQuizSession';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';

const SESSION_SIZE = 10;
const ADVANCE_DELAY_MS = 1800;
// The answer grid appears right where "ענה עכשיו" / "הצג רמז" were, and the clue button stays put:
// a tap this soon after one of them is the second half of a double tap, not a choice.
const TAP_GUARD_MS = 400;
// Spoken form of the points awarded (1..3), with correct number agreement
const POINTS_SPOKEN: Record<number, string> = {
  1: 'נְקֻדָּה אַחַת',
  2: 'שְׁתֵּי נְקֻדּוֹת',
  3: 'שָׁלוֹשׁ נְקֻדּוֹת',
};

export type RiddlesProPhase = 'menu' | 'playing' | 'result';

export interface RiddlesProState {
  phase: RiddlesProPhase;
  current: RiddlePro | null;
  choices: string[];
  cluesRevealed: number;
  answersShown: boolean;
  score: number;
  questionNumber: number;
  total: number;
  lastPoints: number | null;
  lastCorrect: boolean | null;
  startGame: () => void;
  revealClue: () => void;
  showAnswers: () => void;
  selectAnswer: (choice: string) => void;
  restart: () => void;
}

function pickSession(): RiddlePro[] {
  const shuffled = shuffle(RIDDLES_PRO);
  return shuffled.slice(0, SESSION_SIZE);
}

// Answers carry nikud for speech; the wrong options don't. The buttons show every option
// plain, or the one pointed word would give the answer away.
function makeChoices(riddle: RiddlePro): string[] {
  return shuffle([stripNikud(riddle.answer), ...riddle.wrongOptions]);
}

export function useRiddlesProGame(): RiddlesProState {
  // The shared quiz session drives the phase and the question list: QuizGameShell and
  // QuizResultScreen read the global quiz store, so the game has to run through it.
  // The menu's best score is the points earned here (1–3 per riddle), not correct answers × 10.
  const [score, setScore] = useState(0);
  const { phase, current, begin, answer } = useQuizSession<RiddlePro>('riddles-pro', { points: score });
  const index = useQuizGameStore((s) => s.index);

  const [cluesRevealed, setCluesRevealed] = useState(0);
  const [answersShown, setAnswersShown] = useState(false);
  const [lastPoints, setLastPoints] = useState<number | null>(null);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);

  const cluesRef = useRef(0);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastClueAtRef = useRef(-Infinity);
  const answersShownAtRef = useRef(-Infinity);

  const choices = useMemo(() => (current ? makeChoices(current) : []), [current]);

  const resetRiddle = useCallback(() => {
    setCluesRevealed(0);
    setAnswersShown(false);
    cluesRef.current = 0;
    lastClueAtRef.current = -Infinity;
    answersShownAtRef.current = -Infinity;
    setLastPoints(null);
    setLastCorrect(null);
  }, []);

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current) { clearTimeout(advanceTimerRef.current); advanceTimerRef.current = null; }
  }, []);

  // Read each riddle aloud when it appears
  useEffect(() => {
    if (phase === 'playing' && current) speakHebrew(current.riddle, { interrupt: true });
  }, [phase, current]);

  // Don't move on (or speak) after the player has left the page
  useEffect(() => () => { clearAdvanceTimer(); cancelSpeech(); }, [clearAdvanceTimer]);

  const startGame = useCallback(() => {
    clearAdvanceTimer();
    setScore(0);
    resetRiddle();
    begin(pickSession());
  }, [begin, clearAdvanceTimer, resetRiddle]);

  const revealClue = useCallback(() => {
    const now = Date.now();
    if (now - lastClueAtRef.current < TAP_GUARD_MS) return; // double tap: one clue, not two
    lastClueAtRef.current = now;
    const next = cluesRef.current + 1;
    cluesRef.current = next;
    setCluesRevealed(next);
    if (next >= 3) {
      answersShownAtRef.current = now;
      setAnswersShown(true);
    }
  }, []);

  const showAnswers = useCallback(() => {
    answersShownAtRef.current = Date.now();
    setAnswersShown(true);
  }, []);

  const selectAnswer = useCallback((choice: string) => {
    if (!current || advanceTimerRef.current) return;
    if (Date.now() - answersShownAtRef.current < TAP_GUARD_MS) return; // tap meant for the button the grid replaced
    const isCorrect = stripNikud(choice) === stripNikud(current.answer);
    const points = isCorrect ? Math.max(1, 3 - cluesRef.current) : 0;
    setLastCorrect(isCorrect);
    setLastPoints(isCorrect ? points : null);
    if (isCorrect) {
      setScore(s => s + points);
      speakHebrew(`נָכוֹן! ${current.answer}! קִבַּלְתָּ ${POINTS_SPOKEN[points] ?? 'נְקֻדּוֹת'}`, { interrupt: true });
    } else {
      speakHebrew(`לֹא נָכוֹן — הַתְּשׁוּבָה הִיא ${current.answer}`, { interrupt: true });
    }
    answer(choice, isCorrect);
    advanceTimerRef.current = setTimeout(() => {
      advanceTimerRef.current = null;
      resetRiddle();
      useQuizGameStore.getState().nextQuestion();
    }, ADVANCE_DELAY_MS);
  }, [current, answer, resetRiddle]);

  const restart = useCallback(() => {
    clearAdvanceTimer();
    resetRiddle();
    useQuizGameStore.getState().goToMenu();
  }, [clearAdvanceTimer, resetRiddle]);

  return {
    phase, current, choices, cluesRevealed, answersShown,
    score, questionNumber: index + 1, total: SESSION_SIZE, lastPoints, lastCorrect,
    startGame, revealClue, showAnswers, selectAnswer, restart,
  };
}
