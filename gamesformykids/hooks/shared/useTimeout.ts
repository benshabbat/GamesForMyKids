'use client';
import { useCallback, useEffect, useMemo, useRef } from 'react';

/**
 * One pending timeout owned by a component: `set` replaces any pending one,
 * `clear` cancels it, and it is cancelled automatically on unmount — so a
 * delayed state update or sound never fires after the player has left.
 */
export function useTimeout() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const set = useCallback((callback: () => void, ms: number) => {
    clear();
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      callback();
    }, ms);
  }, [clear]);

  useEffect(() => clear, [clear]);

  return useMemo(() => ({ set, clear }), [set, clear]);
}
