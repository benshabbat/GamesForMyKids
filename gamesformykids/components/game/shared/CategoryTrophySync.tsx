'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useProgressTrackingStore } from '@/lib/stores/progressTrackingStore';
import type { CategoryTrophy } from '@/lib/utils/engagement/categoryTrophies';

const CategoryTrophyOverlay = dynamic(() => import('./CategoryTrophyOverlay'));

/** How long the "category complete" trophy stays up before hiding itself. */
const TROPHY_OVERLAY_MS = 4000;

/**
 * Mounts once in the games layout and shows the full-screen trophy when a recorded play
 * completes its category. It lives here and not on the result card because the play is recorded
 * only after that card appears (so the card never counted the game just finished), and because
 * card games have no result card at all.
 */
export default function CategoryTrophySync() {
  const allSessions = useProgressTrackingStore((s) => s.allSessions);
  const [trophy, setTrophy] = useState<CategoryTrophy | null>(null);

  useEffect(() => {
    if (allSessions.length === 0) return;
    let live = true;
    // Loaded on demand: the check needs the whole games registry, which the page itself doesn't.
    void import('@/lib/utils/engagement/categoryTrophies').then(({ claimCategoryTrophy }) => {
      const earned = live ? claimCategoryTrophy(allSessions) : null;
      if (earned) setTrophy(earned);
    });
    return () => { live = false; };
  }, [allSessions]);

  useEffect(() => {
    if (!trophy) return;
    const id = setTimeout(() => setTrophy(null), TROPHY_OVERLAY_MS);
    return () => clearTimeout(id);
  }, [trophy]);

  if (!trophy) return null;
  return <CategoryTrophyOverlay categoryTitle={trophy.title} onDismiss={() => setTrophy(null)} />;
}
