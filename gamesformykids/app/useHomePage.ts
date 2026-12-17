'use client';

import { useState, useCallback, useSyncExternalStore, startTransition } from "react";

const SPLASH_SEEN_KEY = "hasVisited";

export interface UseHomePageReturn {
  showSplash: boolean;
  handleLoadingComplete: () => void;
}

// sessionStorage has no change event for its own tab; the flag is only re-read on render.
const subscribeNever = () => () => {};

function isFirstVisitThisSession(): boolean {
  if (process.env.NODE_ENV === "development") return false;
  try {
    return !sessionStorage.getItem(SPLASH_SEEN_KEY);
  } catch {
    return false;
  }
}

/**
 * לוגיקת עמוד הבית —
 * מחליט אם להציג LoadingScreen (רק בביקור הראשון בסשן, לא ב-dev).
 *
 * The flag is read during the client's first render (useSyncExternalStore; the
 * server snapshot is "no splash"), so a first visit opens on the splash right away
 * instead of rendering the whole home page only to swap it out a moment later.
 * It's marked as seen when the splash finishes.
 */
export function useHomePage(): UseHomePageReturn {
  const firstVisit = useSyncExternalStore(subscribeNever, isFirstVisitThisSession, () => false);
  const [splashDone, setSplashDone] = useState(false);

  const handleLoadingComplete = useCallback(() => {
    try {
      sessionStorage.setItem(SPLASH_SEEN_KEY, "true");
    } catch {}
    // A transition: revealing the page is time-sliced rather than one long task.
    startTransition(() => setSplashDone(true));
  }, []);

  return { showSplash: firstVisit && !splashDone, handleLoadingComplete };
}
