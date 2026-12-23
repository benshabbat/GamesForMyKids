'use client';

import { useEffect } from 'react';
import { useLatestRef } from './useLatestRef';

/**
 * Runs `onLeave` when the tab is closed or goes to another site — React runs no cleanup then.
 * It listens in the capture phase, so an engine that records its own round does so before
 * PlayVisitRecorder looks whether the visit was recorded.
 */
export function usePageLeave(onLeave: () => void): void {
  const onLeaveRef = useLatestRef(onLeave);
  useEffect(() => {
    const run = () => onLeaveRef.current();
    window.addEventListener('pagehide', run, { capture: true });
    return () => window.removeEventListener('pagehide', run, { capture: true });
  }, [onLeaveRef]);
}
