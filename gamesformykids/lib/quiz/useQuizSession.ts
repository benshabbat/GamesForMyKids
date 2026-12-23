'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { useGameStore } from '@/lib/stores/gameStore';
import { useGameProgressStore } from '@/lib/stores/gameProgressStore';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { useLatestRef } from '@/hooks/shared/utils/useLatestRef';
import { usePageLeave } from '@/hooks/shared/utils/usePageLeave';
import { recordPlay } from '@/lib/utils/engagement/recordPlay';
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

/** What a right answer is worth on the progress bar and the result screen. */
const POINTS_PER_ANSWER = 10;

interface QuizSessionOptions {
  /**
   * Points the game awards in its own way (riddles-pro: 1–3 per riddle). Default: correct
   * answers × 10 — the "נקודות" QuizResultScreen shows. Saved as the score, on the menu and
   * in the child's profile.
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

  const { saveGameResultRef } = useGameCompletion(gameType as GameType, { recordsPlay: false });
  const startTimeRef = useRef(0);
  // Answers of the round being played, not yet written to the child's history.
  const answersRef = useRef({ correct: 0, total: 0 });

  /** Records the round's answers once: when it ends, or when it is left in the middle. */
  const closeRound = useCallback(() => {
    const { correct, total } = answersRef.current;
    if (total === 0) return;
    answersRef.current = { correct: 0, total: 0 };
    recordPlay({
      gameType: gameType as GameType,
      score: pointsRef.current ?? correct * POINTS_PER_ANSWER,
      correctAnswers: correct,
      totalAnswers: total,
      durationSeconds: Math.round((Date.now() - startTimeRef.current) / 1000),
    });
  }, [gameType, pointsRef]);
  useEffect(() => closeRound, [closeRound]);
  usePageLeave(closeRound);

  const begin = useCallback((drawn: Q[]) => {
    closeRound();
    const qs = avoidRepeatOpening(drawn, currentRef.current);
    setQuestions(qs);
    startQuiz(gameType, qs.length);
    startTimeRef.current = Date.now();
    useGameStore.getState().startGame(gameType);
    useGameProgressStore.getState().resetProgress();
    useGameProgressStore.getState().setGameActive(true);
  }, [startQuiz, gameType, currentRef, closeRound]);

  const answer = useCallback((value: string, correct: boolean) => {
    if (selected !== null || !current) return;
    storeSelect(value, correct);
    answersRef.current = { correct: answersRef.current.correct + (correct ? 1 : 0), total: answersRef.current.total + 1 };
    useGameProgressStore.getState().recordAttempt(correct);
  }, [selected, current, storeSelect]);

  const reset = useCallback((drawn: Q[]) => {
    closeRound();
    const qs = avoidRepeatOpening(drawn, currentRef.current);
    setQuestions(qs);
    restartQuiz(gameType, qs.length);
    startTimeRef.current = Date.now();
    useGameStore.getState().startGame(gameType);
    useGameProgressStore.getState().resetProgress();
    useGameProgressStore.getState().setGameActive(true);
  }, [restartQuiz, gameType, currentRef, closeRound]);

  useEffect(() => {
    if (phase === 'result') {
      // A 'result' this session never played (left over from another game) must not be saved.
      if (startTimeRef.current === 0 || useQuizGameStore.getState().gameType !== gameType) return;
      const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
      const points = pointsRef.current ?? score * POINTS_PER_ANSWER;
      closeRound();
      saveGameResultRef.current({ score: points, level: 1, durationSeconds });
      // endGame() records highScores from the game store's score, which nothing else sets for
      // a quiz — without this every quiz recorded 0 and the menu's best-score line never showed.
      useGameStore.getState().updateProgress(points, 1);
      useGameStore.getState().endGame();
      useGameProgressStore.getState().setGameActive(false);
    }
  }, [phase, score, saveGameResultRef, gameType, pointsRef, closeRound]);

  return { phase, current, begin, answer, reset };
}
