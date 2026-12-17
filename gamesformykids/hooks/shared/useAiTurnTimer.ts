'use client';
import { useEffect, useRef } from 'react';
import { useTimeout } from './useTimeout';

/**
 * Schedules the computer's move after a short "thinking" delay while `active` is true.
 * The pending timer is cancelled when `active` flips off, when `delayMs` or `resetKey`
 * changes (e.g. a turn counter, so a computer that keeps the turn is re-armed), and on unmount.
 *
 * Mount it once per game, in an always-mounted component — every caller schedules its own timer.
 * `onFire` may change between renders; the latest one is always the one that runs.
 */
export function useAiTurnTimer(
  active: boolean,
  delayMs: number,
  onFire: () => void,
  resetKey?: unknown,
) {
  const timer = useTimeout();
  const onFireRef = useRef(onFire);

  useEffect(() => {
    onFireRef.current = onFire;
  });

  useEffect(() => {
    if (!active) return;
    timer.set(() => onFireRef.current(), delayMs);
    return timer.clear;
  }, [active, delayMs, resetKey, timer]);
}
