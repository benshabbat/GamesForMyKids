'use client';
import { useCallback, useEffect, useRef } from 'react';

const FIRST_REPEAT_DELAY_MS = 320;
const REPEAT_INTERVAL_MS = 130;

/**
 * Press-and-hold support for a button: fires `action` at once on pointer down, then keeps
 * firing while the pointer stays down. Keyboard activation (Enter/Space, `click` with
 * detail 0) fires once; mouse/touch clicks are ignored because pointer down already handled them.
 */
export function useHoldRepeat(action: () => void) {
  const delayRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const repeatRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (delayRef.current !== null) { clearTimeout(delayRef.current); delayRef.current = null; }
    if (repeatRef.current !== null) { clearInterval(repeatRef.current); repeatRef.current = null; }
  }, []);

  const start = useCallback(() => {
    stop();
    action();
    delayRef.current = setTimeout(() => {
      delayRef.current = null;
      repeatRef.current = setInterval(action, REPEAT_INTERVAL_MS);
    }, FIRST_REPEAT_DELAY_MS);
  }, [action, stop]);

  useEffect(() => stop, [stop]);

  return {
    onPointerDown: start,
    onPointerUp: stop,
    onPointerLeave: stop,
    onPointerCancel: stop,
    onClick: (e: { detail: number }) => { if (e.detail === 0) action(); },
  };
}
