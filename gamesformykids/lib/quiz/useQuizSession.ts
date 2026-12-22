'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { useGameStore } from '@/lib/stores/gameStore';
import { useGameProgressStore } from '@/lib/stores/gameProgressStore';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { useLatestRef } from '@/hooks/shared/utils/useLatestRef';
import type { GameType } from '@/lib/types';

/**
 * quizGameStore is one global instance shared by every quiz game, while each
 * game keeps its questions in local state. Start every game from a clean menu
 * and clear the store on the way out, so the next quiz never inherits this
 * one's phase / score / total (blank page, stale result screen, bogus save).
 */
export function useQuizStoreReset(gameType: string) {
  useEffect(() => {
    const { goToMenu } = useQuizGameStore.getState();
    goToMenu();
    return goToMenu;
  }, [gameType]);
}

/**
 * A new round must not open on the question that is still on screen (the last one of the round
 * just played, or the first one of the round left for the menu): every game draws its answer
 * order once per question object, so the child would get the very same buttons in the very same
 * places. Small category pools (2–3 questions) hit this every other replay.
 */
export function avoidRepeatOpening<Q>(qs: Q[], shown: Q | null): Q[] {
  if (shown === null || qs.length < 2 || qs[0] !== shown) return qs;
  return [qs[1]!, qs[0]!, ...qs.slice(2)];
}

interface QuizSessionOptions {
  /**
   * Points the game awards in its own way (riddles-pro: 1–3 per riddle). Default: correct
   * answers × 10 — the "נקודות" QuizResultScreen shows. Recorded as the menu's best score.
   */
  points?: number;
}

export function useQuizSession<Q>(gameType: string, options: QuizSessionOptions = {}) {
  useQuizStoreReset(gameType);
  // Declared before the save effect below, so it is up to date when that effect runs.
  const pointsRef = useLatestRef(options.points);
  const phase    = useQuizGameStore(s => s.phase);
  const index    = useQuizGameStore(s => s.index);
  const selected = useQuizGameStore(s => s.selected);
  const score    = useQuizGameStore(s => s.score);
  const { startQuiz, selectAnswer: storeSelect, restartQuiz } = useQuizGameStore();

  const [questions, setQuestions] = useState<Q[]>([]);
  const current = questions[index] ?? null;
  const currentRef = useLatestRef(current);

  const { saveGameResultRef } = useGameCompletion(gameType as GameType);
  const startTimeRef = useRef(0);

  const begin = useCallback((drawn: Q[]) => {
    const qs = avoidRepeatOpening(drawn, currentRef.current);
    setQuestions(qs);
    startQuiz(gameType, qs.length);
    startTimeRef.current = Date.now();
    useGameStore.getState().startGame(gameType);
    useGameProgressStore.getState().resetProgress();
    useGameProgressStore.getState().setGameActive(true);
  }, [startQuiz, gameType, currentRef]);

  const answer = useCallback((value: string, correct: boolean) => {
    if (selected !== null || !current) return;
    storeSelect(value, correct);
    useGameProgressStore.getState().recordAttempt(correct);
  }, [selected, current, storeSelect]);

  const reset = useCallback((drawn: Q[]) => {
    const qs = avoidRepeatOpening(drawn, currentRef.current);
    setQuestions(qs);
    restartQuiz(gameType, qs.length);
    startTimeRef.current = Date.now();
    useGameStore.getState().startGame(gameType);
    useGameProgressStore.getState().resetProgress();
    useGameProgressStore.getState().setGameActive(true);
  }, [restartQuiz, gameType, currentRef]);

  useEffect(() => {
    if (phase === 'result') {
      // A 'result' this session never played (left over from another game) must not be saved.
      if (startTimeRef.current === 0 || useQuizGameStore.getState().gameType !== gameType) return;
      const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
      saveGameResultRef.current({ score, level: 1, durationSeconds });
      // endGame() records highScores from the game store's score, which nothing else sets for
      // a quiz — without this every quiz recorded 0 and the menu's best-score line never showed.
      useGameStore.getState().updateProgress(pointsRef.current ?? score * 10, 1);
      useGameStore.getState().endGame();
      useGameProgressStore.getState().setGameActive(false);
    }
  }, [phase, score, saveGameResultRef, gameType, pointsRef]);

  return { phase, current, begin, answer, reset };
}
