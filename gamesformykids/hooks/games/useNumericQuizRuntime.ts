'use client';

import { useState, useCallback, useEffect, useRef } from "react";
import { BaseGameItem } from "@/lib/types/core/base";
import { speakHebrew, cancelSpeech } from "@/lib/utils/speech/enhancedSpeechUtils";
import { useGameAudio } from "@/hooks/shared/audio/useGameAudio";
import {
  delay,
  playSuccessSound as playSound,
  handleWrongGameAnswer,
  handleCorrectGameAnswer,
  speakStartMessage,
} from "@/lib/utils/game/gameUtils";
import { GAME_CONSTANTS } from "@/lib/constants";
import { useGameProgressStore } from "@/lib/stores/gameProgressStore";
import { useGameSessionStore } from "@/lib/stores/gameSessionStore";
import { useGameStore } from "@/lib/stores/gameStore";
import { useGameCompletion } from "@/hooks/shared/progress/useGameCompletion";
import { usePageLeave } from "@/hooks/shared/utils/usePageLeave";
import { recordPlay } from "@/lib/utils/engagement/recordPlay";
import type {
  NumericQuizState,
  NumericQuizCallbacks,
} from "./useNumericQuizRuntime.types";

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

/**
 * Shared runtime hook for numeric quiz games (math, counting).
 *
 * Owns the common async flow:
 *   startGame → answer handling → celebration → next challenge → session/progress bridge
 *
 * Game-specific logic (challenge generation, speech text, option pool) is
 * injected via `callbacks` so each game remains independently testable.
 */
export function useNumericQuizRuntime<TChallenge extends { answer: number }>(
  callbacks: NumericQuizCallbacks<TChallenge>,
) {
  const {
    gameType,
    generateChallenge,
    generateOptions,
    speakQuestion,
    toChallengeItem,
    toOptionItem,
    onChallengeChange,
  } = callbacks;

  const [gameState, setGameState] = useState<NumericQuizState<TChallenge>>({
    currentChallenge: null,
    score: 0,
    level: 1,
    isPlaying: false,
    showCelebration: false,
    options: [],
  });

  // Answers this game, for the accuracy badge (UltimateGamePage shows currentAccuracy).
  const [answers, setAnswers] = useState({ correct: 0, total: 0 });
  const currentAccuracy = answers.total > 0 ? Math.round((answers.correct / answers.total) * 100) : 0;

  const { audioContext, speechEnabled } = useGameAudio();
  const { saveGameResultRef } = useGameCompletion(gameType, { recordsPlay: false });
  const startTimeRef = useRef(0);

  // Bumped on every handled answer, new game, reset and unmount: an answer's feedback
  // (celebration, then the next question is read) only goes on while its turn is the
  // latest, so nothing is shown or said for a round that was left behind.
  const turnRef = useRef(0);
  const isCurrentTurn = (turn: number) => turnRef.current === turn;

  // Writes the game to the child's history, once per game.
  const recordedRef = useRef(false);
  const recordRound = useCallback(() => {
    const { score, level, attempts, correctAnswers } = useGameProgressStore.getState();
    if (startTimeRef.current === 0 || attempts === 0 || recordedRef.current) return;
    recordedRef.current = true;
    const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
    recordPlay({ gameType, score, level, correctAnswers, totalAnswers: attempts, durationSeconds });
  }, [gameType]);
  usePageLeave(recordRound);

  // Reads saveGameResultRef.current at call time (like useBaseGame) so the latest version
  // runs — auth may finish loading after mount, and a copy captured at setup would still
  // have user === null and silently skip the save.
  const saveResult = useCallback(() => {
    // startTimeRef is 0 until startGame() ran: a score left in the shared progress store by
    // another game must not be saved here (duration would be ~Date.now()/1000 seconds).
    if (startTimeRef.current === 0) return;
    recordRound();
    const { score, level } = useGameProgressStore.getState();
    const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
    if (score > 0) saveGameResultRef.current({ score, level, durationSeconds });
  }, [saveGameResultRef, recordRound]);

  // Save score to Supabase on unmount (user navigates away from the game), and stop
  // any question still being read.
  useEffect(() => {
    return () => {
      turnRef.current += 1;
      cancelSpeech();
      saveResult();
    };
  }, [saveResult]);

  // ---------------------------------------------------------------------------
  // Internal helpers
  // ---------------------------------------------------------------------------

  /** Apply a new challenge: update local state + sync Zustand session store. */
  const _applyChallenge = useCallback((challenge: TChallenge, level: number) => {
    const options = generateOptions(challenge.answer, level);
    setGameState(prev => ({ ...prev, currentChallenge: challenge, options }));
    useGameSessionStore.getState().setChallengeAndOptions(
      toChallengeItem(challenge),
      options.map(toOptionItem),
    );
    onChallengeChange?.(challenge);
  }, [generateOptions, toChallengeItem, toOptionItem, onChallengeChange]);

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------

  const startGame = useCallback(async () => {
    const turn = ++turnRef.current;
    try {
      // "Play again" during a game (speed mode) saves the game it replaces.
      if (useGameProgressStore.getState().isGameActive) saveResult();
      startTimeRef.current = Date.now();
      recordedRef.current = false;
      setAnswers({ correct: 0, total: 0 });
      setGameState({
        currentChallenge: null,
        score: 0,
        level: 1,
        isPlaying: true,
        showCelebration: false,
        options: [],
      });

      const progressStore = useGameProgressStore.getState();
      progressStore.resetProgress();
      progressStore.setGameActive(true);
      useGameSessionStore.getState().resetSession();
      useGameStore.getState().startGame(gameType);

      await delay(GAME_CONSTANTS.DELAYS.START_GAME_DELAY);
      if (!isCurrentTurn(turn)) return;
      await speakStartMessage();
      if (!isCurrentTurn(turn)) return;

      const challenge = generateChallenge(1);
      _applyChallenge(challenge, 1);

      await delay(GAME_CONSTANTS.DELAYS.NEXT_ITEM_DELAY);
      if (!isCurrentTurn(turn)) return;
      await speakQuestion(challenge);
    } catch (error) {
      console.error("Error in startGame:", error);
    }
  }, [_applyChallenge, generateChallenge, speakQuestion, saveResult, gameType]);

  const handleNumberClick = useCallback(async (selectedNumber: number) => {
    // The answer cards stay on screen during the celebration: tapping the right one
    // again must not score it twice and queue a second next question.
    if (!gameState.currentChallenge || useGameSessionStore.getState().showCelebration) return;
    const turn = ++turnRef.current;

    const isCorrect = selectedNumber === gameState.currentChallenge.answer;
    setAnswers(prev => ({ correct: prev.correct + (isCorrect ? 1 : 0), total: prev.total + 1 }));
    // Counted in the progress store too: speed mode reports "X of Y" from it.
    useGameProgressStore.getState().recordAttempt(isCorrect, 0);

    if (isCorrect) {
      playSound(audioContext);

      const onComplete = async () => {
        if (!isCurrentTurn(turn)) return;
        // handleCorrectGameAnswer has just raised the level in the progress store (where the
        // level is tracked), so read it here: generating the next challenge from the stale
        // local gameState.level would keep the game at level 1 forever.
        const level = useGameProgressStore.getState().level;
        const nextChallenge = generateChallenge(level);
        const nextOptions = generateOptions(nextChallenge.answer, level);

        setGameState(prev => ({ ...prev, level, currentChallenge: nextChallenge, options: nextOptions }));
        useGameSessionStore.getState().setChallengeAndOptions(
          toChallengeItem(nextChallenge),
          nextOptions.map(toOptionItem),
        );
        onChallengeChange?.(nextChallenge);

        await delay(300);
        if (!isCurrentTurn(turn)) return;
        await speakQuestion(nextChallenge);
      };

      await handleCorrectGameAnswer(
        (v) => {
          if (!isCurrentTurn(turn)) return;
          setGameState(prev => ({ ...prev, showCelebration: v }));
          useGameSessionStore.getState().setShowCelebration(v);
        },
        onComplete,
        () => isCurrentTurn(turn),
      );
      if (!isCurrentTurn(turn)) return;
      // The start screen's best score is kept in gameStore.
      const { score, level } = useGameProgressStore.getState();
      useGameStore.getState().updateProgress(score, level);
    } else {
      const challenge = gameState.currentChallenge;
      await handleWrongGameAnswer(async () => {
        // A newer tap reads the question again itself.
        if (isCurrentTurn(turn)) await speakQuestion(challenge);
      });
    }
  }, [gameState, generateChallenge, generateOptions, toChallengeItem, toOptionItem, onChallengeChange, speakQuestion, audioContext]);

  /** Bridge for the universal card-click system (UltimateGamePage). */
  const handleItemClick = useCallback(async (item: BaseGameItem) => {
    await handleNumberClick(Number(item.name));
  }, [handleNumberClick]);

  /** Speak an arbitrary item name — used by GameLogicSync. */
  const speakItemName = useCallback(async (itemName: string): Promise<void> => {
    if (!speechEnabled) return;
    try {
      await speakHebrew(itemName, { interrupt: true });
    } catch {
      // ignore speech errors
    }
  }, [speechEnabled]);

  /** Ends the game: saves it, records the best score and goes back to the start screen. */
  const resetGame = () => {
    turnRef.current += 1;
    cancelSpeech();
    saveResult();
    startTimeRef.current = 0;
    const { score, level } = useGameProgressStore.getState();
    useGameStore.getState().updateProgress(score, level);
    useGameStore.getState().endGame();
    useGameProgressStore.getState().setGameActive(false);
    useGameProgressStore.getState().resetProgress();
    useGameSessionStore.getState().resetSession();
    setAnswers({ correct: 0, total: 0 });
    setGameState({
      currentChallenge: null,
      score: 0,
      level: 1,
      isPlaying: false,
      showCelebration: false,
      options: [],
    });
  };

  return {
    gameState,
    startGame,
    handleNumberClick,
    handleItemClick,
    speakItemName,
    resetGame,
    currentAccuracy,
  };
}
