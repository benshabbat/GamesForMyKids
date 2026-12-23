'use client';

import { useEffect, useRef } from "react";
import { useMemoryStore } from "./stores/useMemoryStore";
import { MEMORY_GAME_CONSTANTS } from "@/lib/constants";
import { playMemorySuccessSound } from "@/lib/utils/game/gameUtils";
import { cancelSpeech } from "@/lib/utils/speech/speaker";
import { isPageHidden } from '@/lib/utils/game/pageHidden';

interface UseMemoryGameContentReturn {
  phase: import('./stores/memoryStoreTypes').MemoryPhase;
}

/**
 * ה-side-effects של המשחק: טיימר, סיום זמן, בדיקת התאמות וצליל הצלחה.
 * מחזיר רק את הערכים שה-UI צריך לצרוך.
 * שמירת תוצאת הניצחון נעשית פעם אחת ב-GameWinMessage.
 */
export function useMemoryGameContent(): UseMemoryGameContentReturn {
  const {
    phase,
    isGamePaused,
    timeLeft,
    flippedCards,
    matchedPairs,
    incrementTimer,
    decrementTimeLeft,
    setPhase,
    resolveMatch,
  } = useMemoryStore();

  // Cancel speech on new game so old utterances don't play into the new game
  useEffect(() => {
    if (phase === 'playing') cancelSpeech();
  }, [phase]);

  // Resolve card match after flip animation delay
  useEffect(() => {
    if (flippedCards.length !== 2) return;
    const [first, second] = flippedCards;
    const id = setTimeout(
      () => resolveMatch(first!, second!),
      MEMORY_GAME_CONSTANTS.FLIP_DURATION * 0.6,
    );
    return () => clearTimeout(id);
  // flippedCards reference changes on every flip; we only want to re-run when length reaches 2
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flippedCards.length, resolveMatch]);

  // Play success sound when a match is confirmed — audio stays out of the store.
  // Keyed on the matched-pair count (which grows on every match and resets with the
  // game) so back-to-back matches each get a sound.
  const matchedCount = matchedPairs.length;
  const prevMatchedCountRef = useRef(matchedCount);
  useEffect(() => {
    if (matchedCount > prevMatchedCountRef.current) {
      playMemorySuccessSound(null);
    }
    prevMatchedCountRef.current = matchedCount;
  }, [matchedCount]);

  // ── Timer ────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'playing' || isGamePaused) return;
    const id = setInterval(() => {
      if (isPageHidden()) return; // the clock stops while the child is away
      incrementTimer();
      decrementTimeLeft();
    }, 1000);
    return () => clearInterval(id);
  }, [phase, isGamePaused, incrementTimer, decrementTimeLeft]);

  // ── Time-up check ────────────────────────────────────────────────────────
  useEffect(() => {
    if (timeLeft <= 0 && phase === 'playing') {
      setPhase('timeout');
    }
  }, [timeLeft, phase, setPhase]);

  return { phase };
}
