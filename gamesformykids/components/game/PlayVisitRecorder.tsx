'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useProgressTrackingStore } from '@/lib/stores/progressTrackingStore';
import { recordPlay } from '@/lib/utils/engagement/recordPlay';
import type { GameType } from '@/lib/types/core/base';

/** Fewer taps or less time than this is a look around, not a game. */
const MIN_INPUTS = 5;
const MIN_SECONDS = 10;

interface Props {
  gameType: GameType;
  children: ReactNode;
}

const lastPlayOf = (gameType: GameType) =>
  useProgressTrackingStore.getState().allSessions.findLast((s) => s.gameType === gameType);

/**
 * Wraps a game that may never "end": drawing, coloring, building, the tools — or an arcade game
 * left in the middle. When the child leaves after really playing, and the game recorded nothing
 * of its own during the visit, the visit is recorded as a play without a score.
 */
export default function PlayVisitRecorder({ gameType, children }: Props) {
  const inputsRef = useRef(0);

  useEffect(() => {
    const startedAt = Date.now();
    const before = lastPlayOf(gameType);
    let done = false;
    inputsRef.current = 0;

    const onKeyDown = () => { inputsRef.current += 1; };
    const finish = (endedAt: number) => {
      const seconds = Math.round((endedAt - startedAt) / 1000);
      if (done || inputsRef.current < MIN_INPUTS || seconds < MIN_SECONDS) return;
      if (lastPlayOf(gameType) !== before) return;
      done = true;
      recordPlay({ gameType, durationSeconds: seconds });
    };

    const onPageHide = () => finish(Date.now());

    // Keyboard games listen on the window, so their keys never pass through the wrapper below.
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pagehide', onPageHide);
      // After the game's own cleanup, which may record the play itself.
      const endedAt = Date.now();
      queueMicrotask(() => finish(endedAt));
    };
  }, [gameType]);

  return (
    <div className="contents" onPointerDownCapture={() => { inputsRef.current += 1; }}>
      {children}
    </div>
  );
}
