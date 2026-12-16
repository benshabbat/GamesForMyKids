'use client';
import { useState, useEffect, useCallback } from 'react';
import type { BaseGameItem } from '@/lib/types/core/base';

const STEP_MS = 2500;

/**
 * "Learn before you play" walkthrough: shows one item at a time, says its name
 * when it appears, and moves on every 2.5s (or on `next`). Calls `onComplete`
 * after the last item.
 */
export function useStudySequence(items: BaseGameItem[], onSpeak: (name: string) => void, onComplete: () => void) {
  const [idx, setIdx] = useState(0);
  const current = items[idx];
  const isLast = idx >= items.length - 1;

  // Speak each item once, when it appears.
  useEffect(() => {
    if (current) onSpeak(current.name);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  // Auto-advance; restarts whenever the item changes.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (idx < items.length - 1) setIdx(i => i + 1);
      else onComplete();
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [idx, items.length, onComplete]);

  const next = useCallback(() => {
    if (idx < items.length - 1) setIdx(i => i + 1);
    else onComplete();
  }, [idx, items.length, onComplete]);

  return { current, position: idx + 1, total: items.length, isLast, next };
}
