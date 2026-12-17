/** Medal emoji for a 0-100 score percentage. Gold from 80, silver from `silverAt` (default 60). */
export function medalFor(pct: number, silverAt = 60): string {
  if (pct >= 80) return '🥇';
  if (pct >= silverAt) return '🥈';
  return '🥉';
}

/** Rounded percentage of `part` out of `total`, clamped to 0-100 (0 when `total` is 0). */
export function percentOf(part: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((part / total) * 100)));
}
