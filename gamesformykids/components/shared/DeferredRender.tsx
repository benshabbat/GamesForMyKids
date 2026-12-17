'use client';

import { useDeferredValue, type ReactNode } from 'react';

/**
 * Renders `children` in a background pass right after the first paint instead of
 * in the same render as everything above them.
 *
 * `useDeferredValue(true, false)` gives `false` on the first render and schedules a
 * re-render with `true` at transition priority, which React time-slices and lets
 * input interrupt — so a long below-the-fold section no longer turns the page's
 * first render into one long main-thread task. Use it for content that starts
 * off-screen: it appears a moment after the rest, without shifting what's above it.
 */
export function DeferredRender({ children }: { children: ReactNode }) {
  const ready = useDeferredValue(true, false);
  return ready ? <>{children}</> : null;
}
