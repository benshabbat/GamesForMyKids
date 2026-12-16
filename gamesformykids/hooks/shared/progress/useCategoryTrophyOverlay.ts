'use client';
import { useEffect, useState } from 'react';
import { useCategoryCompletion } from './useCategoryCompletion';

/** How long the "category complete" trophy stays up before hiding itself. */
const TROPHY_OVERLAY_MS = 4000;

type Trophy = { title: string };

/**
 * The full-screen trophy shown when this game's result completes its whole
 * category for the first time. Returns the trophy while it should be on
 * screen (null otherwise); it hides itself after a few seconds or on dismiss.
 */
export function useCategoryTrophyOverlay(gameType: string | undefined) {
  const trophy = useCategoryCompletion(gameType);
  const [hiddenTrophy, setHiddenTrophy] = useState<Trophy | null>(null);

  useEffect(() => {
    if (!trophy) return;
    const t = setTimeout(() => setHiddenTrophy(trophy), TROPHY_OVERLAY_MS);
    return () => clearTimeout(t);
  }, [trophy]);

  return {
    trophy: trophy && trophy !== hiddenTrophy ? trophy : null,
    dismiss: () => setHiddenTrophy(trophy),
  };
}
