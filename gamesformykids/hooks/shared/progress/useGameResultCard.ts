'use client';
import { useMemo } from 'react';
import { getNextGameInCategory } from '@/lib/utils/game/getNextGameInCategory';
import { getActiveHoliday } from '@/lib/constants/holidayLanes';
import { useAudioSettingsStore } from '@/lib/stores/audioSettingsStore';

/** A score percentage at or above this earns a printable certificate. */
const CERTIFICATE_MIN_PERCENT = 80;

interface Options {
  gameType: string | undefined;
  score: number | undefined;
  best: number | undefined;
  scorePercent: number | undefined;
}

/** Everything the shared result card derives from a finished game besides what it is told to show. */
export function useGameResultCard({ gameType, score, best, scorePercent }: Options) {
  const holidayThemesEnabled = useAudioSettingsStore((s) => s.holidayThemesEnabled);
  const holiday = useMemo(() => (holidayThemesEnabled ? getActiveHoliday() : null), [holidayThemesEnabled]);
  const nextGame = useMemo(() => (gameType ? getNextGameInCategory(gameType) : null), [gameType]);

  return {
    holiday,
    nextGame,
    isNewRecord: score !== undefined && best !== undefined && score > 0 && score === best,
    showCertificate: scorePercent !== undefined && scorePercent >= CERTIFICATE_MIN_PERCENT,
    /** Confetti for any finished game except an explicit zero score. */
    showCelebration: score === undefined || score > 0,
  };
}
