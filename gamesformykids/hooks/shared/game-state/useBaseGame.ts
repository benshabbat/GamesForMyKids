'use client';

import { useEffect, useRef, useState, useCallback } from "react";
import { BaseGameItem, BaseGameState } from "@/lib/types/core/base";
import { UseBaseGameConfig } from "@/lib/types/hooks/game-state";
import { useGameAudio } from "../audio/useGameAudio";
import { useGameOptions } from "./useGameOptions";
import { useGameHints } from "../ui/useGameHints";
import { useSessionStats } from "../progress/useSessionStats";
import { useGameCompletion } from "../progress/useGameCompletion";
import {
  delay,
  handleWrongGameAnswer,
  getRandomItem,
  handleCorrectGameAnswer,
  speakStartMessage,
} from "@/lib/utils/game/gameUtils";
import { cancelSpeech } from "@/lib/utils/speech/enhancedSpeechUtils";
import { makeItemNameSpeaker } from "./itemNameSpeaker";
import {
  getStreakBonus,
  getSessionDurationSeconds,
  collectMistakeItems,
  buildMistakeReviewRound,
  dealDeck,
  optionsFor,
} from "./baseGameHelpers";
import { GAME_CONSTANTS } from "@/lib/constants";
import { useGameProgressStore, useGameStore } from "@/lib/stores";
import { useGameSessionStore } from "@/lib/stores/gameSessionStore";
import { trackEvent } from "@/lib/analytics/trackEvent";

/**
 * Hook בסיסי לכל המשחקים הפשוטים
 * מכיל את כל הלוגיקה הבסיסית המשותפת + שיפורים
 */
export function useBaseGame<T extends BaseGameItem = BaseGameItem>(config: UseBaseGameConfig) {
  const { gameType, items, pronunciations, gameConstants, customAudio, uniqueByField, distinctVisuals = false } = config;
  const optionsCount = gameConstants.OPTIONS_COUNT ?? GAME_CONSTANTS.OPTIONS_COUNT;

  // Mistakes from the last completed session — persists until the next startGame
  const [lastMistakeItems, setLastMistakeItems] = useState<T[]>([]);
  // When set, the game uses only these items (mistake review mode)
  const [reviewItems, setReviewItems] = useState<T[] | null>(null);

  // The items in the order this game brings them into play; dealt anew by startGame.
  const [deck, setDeck] = useState<T[] | null>(null);

  const effectiveItems = (reviewItems ?? deck ?? items) as T[];

  // ── Zustand store reads (score / level / isPlaying) ─────
  const score          = useGameProgressStore((s) => s.score);
  const level          = useGameProgressStore((s) => s.level);
  const isGameActive   = useGameProgressStore((s) => s.isGameActive);

  // ── Zustand game session store (currentChallenge / options / showCelebration) ──
  const currentChallenge = useGameSessionStore((s) => s.currentChallenge) as T | null;
  const options          = useGameSessionStore((s) => s.options) as T[];
  const showCelebration  = useGameSessionStore((s) => s.showCelebration);
  const wrongAttempts    = useGameSessionStore((s) => s.wrongAttempts);

  // Reconstruct the familiar gameState shape for callers (backward compat)
  const gameState: BaseGameState<T> = {
    currentChallenge,
    options,
    showCelebration,
    score,
    level,
    isPlaying: isGameActive,
  };

  // Hooks משותפים
  const { speechEnabled, playSuccessSound } = useGameAudio();
  
  // Hints system
  const hintsHooks = useGameHints({
    currentChallenge,
    wrongAttempts,
  });

  // Progress tracking
  const progressHooks = useSessionStats(gameType);

  // Supabase progress persistence — single atomic upsert per session
  const { saveGameResultRef } = useGameCompletion(gameType, { recordsPlay: false });
  // Set in the mount effect below, not here: `Date.now()` in a render body is
  // impure, and the value would be overwritten before anything reads it anyway
  // (the only reader is the effect's own cleanup).
  const sessionStartRef = useRef(0);

  // Bumped on every handled answer, new session, reset and unmount. An answer's
  // feedback runs on for ~2s (celebration, then the next item is said); each chain
  // checks it is still the latest turn, so a round left behind — the child went home,
  // pressed "play again", or tapped again — never sets a stale challenge or speaks.
  const turnRef = useRef(0);
  const isCurrentTurn = (turn: number) => turnRef.current === turn;

  // The session record (parent dashboard, mastery stars) is closed when the page is
  // left too, not only on reset: read the latest endSession at cleanup time.
  const endSessionRef = useRef(progressHooks.endSession);
  useEffect(() => {
    endSessionRef.current = progressHooks.endSession;
  });

  // Save on unmount (user navigates away mid-game).
  // Read saveGameResultRef.current at cleanup time so we always call the
  // latest version (auth may load after this effect mounts).
  useEffect(() => {
    sessionStartRef.current = Date.now();
    return () => {
      turnRef.current += 1;
      cancelSpeech();
      endSessionRef.current();
      const { score: s, level: l, isGameActive } = useGameProgressStore.getState();
      if (isGameActive && (s > 0 || l > 1)) {
        const durationSeconds = getSessionDurationSeconds(sessionStartRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
        saveGameResultRef.current({ score: s, level: l, durationSeconds });
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const { getRandomChallenge, getOptionsForChallenge } = useGameOptions({
    allItems: effectiveItems,
    level,
    baseCount: gameConstants.BASE_COUNT,
    increment: gameConstants.INCREMENT,
    levelThreshold: gameConstants.LEVEL_THRESHOLD,
    optionsCount,
    ...(uniqueByField ? { uniqueByField } : {}),
    distinctVisuals,
  });

  // פונקציות דיבור
  const speakItemNameFunc = makeItemNameSpeaker({ customAudio, speechEnabled, pronunciations });

  // Helper shared by startGame and startMistakeReview
  const _beginSession = async (firstChallenge: T, firstOptions: T[]) => {
    const turn = ++turnRef.current;
    const progressStore = useGameProgressStore.getState();
    const { score: prevScore, level: prevLevel, isGameActive } = progressStore;
    if (isGameActive && (prevScore > 0 || prevLevel > 1)) {
      const durationSeconds = getSessionDurationSeconds(sessionStartRef.current);
      saveGameResultRef.current({ score: prevScore, level: prevLevel, durationSeconds });
    }
    // "Play again" while a session is running (speed mode) closes that session first.
    progressHooks.endSession();
    progressStore.resetProgress();
    progressStore.setGameActive(true);
    sessionStartRef.current = Date.now();
    useGameStore.getState().startGame(gameType);
    trackEvent('game_start', { game_type: gameType });
    useGameSessionStore.getState().resetSession();
    progressHooks.startSession();
    await delay(GAME_CONSTANTS.DELAYS.START_GAME_DELAY);
    if (!isCurrentTurn(turn)) return;
    await speakStartMessage();
    if (!isCurrentTurn(turn)) return;
    useGameSessionStore.getState().setChallengeAndOptions(firstChallenge, firstOptions);
    await delay(GAME_CONSTANTS.DELAYS.NEXT_ITEM_DELAY);
    if (!isCurrentTurn(turn)) return;
    await speakItemNameFunc(firstChallenge.name);
  };

  // התחלת משחק
  const startGame = async () => {
    setReviewItems(null); // reset to full item pool
    const rules = { optionsCount, uniqueByField, distinctVisuals };
    const newDeck = dealDeck(gameType, items as T[], rules);
    setDeck(newDeck);
    // Drawn from the new deck directly: the hook sees it only on the next render.
    const pool = newDeck.slice(0, gameConstants.BASE_COUNT);
    const challenge = getRandomItem(pool) as T;
    await _beginSession(challenge, optionsFor(challenge, pool, rules));
  };

  // התחלת סשן תרגול טעויות — משחק רק עם הפריטים שהמשתמש פספס
  const startMistakeReview = useCallback(async () => {
    if (lastMistakeItems.length < 2) return;
    setReviewItems(lastMistakeItems);
    // Pick first challenge directly from lastMistakeItems (reviewItems update is async)
    const { challenge, options: newOptions } = buildMistakeReviewRound(lastMistakeItems, distinctVisuals, optionsCount);
    await _beginSession(challenge, newOptions);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastMistakeItems]);

  // טיפול בלחיצה על פריט
  const handleItemClick = async (selectedItem: T) => {
    if (!currentChallenge || showCelebration) return;
    const turn = ++turnRef.current;

    if (selectedItem.name === currentChallenge.name) {
      // תשובה נכונה
      trackEvent('correct_answer', { game_type: gameType });
      playSuccessSound();
      useGameSessionStore.getState().resetWrongAttempts();

      // Count the answer (speed mode's "X of Y") and the streak; the points come below.
      useGameProgressStore.getState().recordAttempt(true, 0);
      const newStreak = useGameProgressStore.getState().streakCount;
      // Milestone bonuses: 5→+5pts, 10→+10pts, 20→+20pts
      const bonus = getStreakBonus(newStreak);
      if (bonus) useGameProgressStore.getState().incrementScore(bonus);

      // Read current store values for progress tracking
      const { score: currentScore, level: currentLevel } = useGameProgressStore.getState();
      progressHooks.recordCorrectAnswer(
        currentChallenge,
        currentScore + GAME_CONSTANTS.SCORE_INCREMENT,
        currentLevel + 1,
      );
      
      const challenge = getRandomChallenge(currentChallenge) as T;
      const newOptions = getOptionsForChallenge(challenge) as T[];
      
      const onComplete = async () => {
        if (!isCurrentTurn(turn)) return;
        useGameSessionStore.getState().setChallengeAndOptions(challenge, newOptions);
        await delay(500);
        if (!isCurrentTurn(turn)) return;
        await speakItemNameFunc(challenge.name);
      };

      // handleCorrectGameAnswer now updates score/level via store internally
      await handleCorrectGameAnswer(
        (v) => { if (isCurrentTurn(turn)) useGameSessionStore.getState().setShowCelebration(v); },
        onComplete,
        () => isCurrentTurn(turn),
      );
      if (!isCurrentTurn(turn)) return;

      // Sync updated store values to global game session
      const updated = useGameProgressStore.getState();
      useGameStore.getState().updateProgress(updated.score, updated.level);
    } else {
      // תשובה שגויה
      trackEvent('wrong_answer', { game_type: gameType });
      useGameSessionStore.getState().incrementWrongAttempts();
      // Count the answer and reset the streak
      useGameProgressStore.getState().recordAttempt(false, 0);
      progressHooks.recordMistake(currentChallenge, 1);

      await handleWrongGameAnswer(async () => {
        // A newer tap has its own "try again" and says the item itself.
        if (isCurrentTurn(turn)) await speakItemNameFunc(currentChallenge.name);
      });
    }
  };

  // איפוס משחק
  const resetGame = () => {
    // Stop the round's pending feedback: no next item may be set or said after the game ended.
    turnRef.current += 1;
    cancelSpeech();
    // Capture final score/level before resetting local state
    const { score: finalScore, level: finalLevel } = useGameProgressStore.getState();

    // Preserve mistake items so the start screen can offer a review round
    const mistakeNames = progressHooks.currentSession?.mistakes?.map((m) => m.item) ?? [];
    const capturedMistakes = collectMistakeItems(items as T[], mistakeNames);
    setLastMistakeItems(capturedMistakes);
    setReviewItems(null);

    progressHooks.endSession();
    // The best score is taken from gameStore's copy, which only catches up once a
    // celebration ends; finishing during one must not drop that answer's points.
    useGameStore.getState().updateProgress(finalScore, finalLevel);
    useGameStore.getState().endGame();
    useGameProgressStore.getState().setGameActive(false);
    useGameProgressStore.getState().resetProgress();
    useGameSessionStore.getState().resetSession();

    trackEvent('game_complete', { game_type: gameType, score: finalScore });

    // Persist progress to Supabase — single atomic upsert
    if (finalScore > 0 || finalLevel > 1) {
      const durationSeconds = getSessionDurationSeconds(sessionStartRef.current);
      saveGameResultRef.current({ score: finalScore, level: finalLevel, durationSeconds });
    }
  };

  return {
    gameState,
    speakItemName: speakItemNameFunc,
    startGame,
    handleItemClick,
    resetGame,
    // שיפורים חדשים
    hints: hintsHooks.hints || [],
    hasMoreHints: hintsHooks.hasMoreHints || false,
    showNextHint: hintsHooks.showNextHint || (() => {}),
    currentAccuracy: progressHooks.getCurrentAccuracy() || 0,
    // תרגול טעויות
    lastMistakeItems,
    startMistakeReview,
  };
}
