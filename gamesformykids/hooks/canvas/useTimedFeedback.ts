import { useCallback, useRef, useState } from 'react';

export type TimedFeedback = { text: string; ok: boolean };

/**
 * A toast message that clears itself after a number of milliseconds, driven by the game loop's `dt`
 * (so it pauses together with the loop). Call `tickFeedback(dt)` once per frame.
 */
export function useTimedFeedback() {
  const [feedback, setFeedback] = useState<TimedFeedback | null>(null);
  const timerRef = useRef(0);

  const showFeedback = useCallback((text: string, ok: boolean, durationMs: number) => {
    setFeedback({ text, ok });
    timerRef.current = durationMs;
  }, []);

  const tickFeedback = useCallback((dt: number) => {
    if (timerRef.current > 0) {
      timerRef.current -= dt;
      if (timerRef.current <= 0) setFeedback(null);
    }
  }, []);

  const resetFeedback = useCallback(() => {
    timerRef.current = 0;
    setFeedback(null);
  }, []);

  return { feedback, showFeedback, tickFeedback, resetFeedback };
}
