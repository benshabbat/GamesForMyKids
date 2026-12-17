'use client';
import { useRef } from 'react';
import type { PointerEvent } from 'react';

type Dir = 'N' | 'E' | 'S' | 'W';

const MIN_SWIPE_PX = 24;

/** Turns a swipe on an element into a single direction callback. */
export function useSwipe(onSwipe: (dir: Dir) => void) {
  const startRef = useRef<{ x: number; y: number } | null>(null);

  return {
    onPointerDown: (e: PointerEvent) => { startRef.current = { x: e.clientX, y: e.clientY }; },
    onPointerCancel: () => { startRef.current = null; },
    onPointerUp: (e: PointerEvent) => {
      const start = startRef.current;
      startRef.current = null;
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < MIN_SWIPE_PX) return;
      if (Math.abs(dx) > Math.abs(dy)) onSwipe(dx > 0 ? 'E' : 'W');
      else onSwipe(dy > 0 ? 'S' : 'N');
    },
  };
}
