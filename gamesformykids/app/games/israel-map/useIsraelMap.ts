'use client';
import { useState, useCallback, useEffect, useRef } from 'react';
import { useMapStore } from './mapStore';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';

export function useIsraelMap() {
  const {
    phase, current, foundIds, score, total, lastResult, level,
    startGame, checkTap, markFound, markMissed, nextLocation, resetGame,
  } = useMapStore();

  // Save once per journey (playing → result): places found on the first try, as the result card shows.
  const { saveGameResultRef } = useGameCompletion('israel-map');
  usePhaseGameCompletion(phase, saveGameResultRef, () => ({ score, level }), ['result']);

  const [feedback, setFeedback] = useState<string | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Bumped on reset/unmount so a pending "next place" from an earlier answer is ignored.
  const advanceTokenRef = useRef(0);

  useEffect(() => {
    if (current && phase === 'playing') {
      speakHebrew(`לְחַץ עַל ${current.nameNikud}`, { interrupt: true });
    }
  }, [current, phase]);

  const handleTap = useCallback((svgX: number, svgY: number) => {
    if (!current || lastResult !== null) return;
    const hit = checkTap(svgX, svgY);

    if (hit) {
      markFound();
      setFeedback('correct');
      // Move on once the fact has been read to the end (and at least 2.5s), so the next
      // prompt doesn't cut the fact off halfway.
      const token = ++advanceTokenRef.current;
      void Promise.all([
        speakHebrew(`נָכוֹן! ${current.factNikud}`, { interrupt: true }),
        new Promise((resolve) => setTimeout(resolve, 2500)),
      ]).then(() => {
        if (advanceTokenRef.current !== token) return;
        setFeedback(null);
        nextLocation();
      });
    } else {
      markMissed();
      setFeedback('wrong');
      speakHebrew(`נַסֵּה שׁוּב — לְחַץ עַל ${current.nameNikud}`, { interrupt: true });
      feedbackTimerRef.current = setTimeout(() => {
        setFeedback(null);
        useMapStore.setState({ lastResult: null });
      }, 1200);
    }
  }, [current, lastResult, checkTap, markFound, markMissed, nextLocation]);

  useEffect(() => () => {
    advanceTokenRef.current++;
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
  }, []);

  // Leaving mid-feedback must cancel the pending nextLocation(): after a reset the queue is
  // empty, so it would jump from the menu straight to the result screen.
  const handleReset = useCallback(() => {
    advanceTokenRef.current++;
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    setFeedback(null);
    resetGame();
  }, [resetGame]);

  return { phase, current, foundIds, score, total, lastResult, feedback, startGame, handleTap, resetGame: handleReset };
}
