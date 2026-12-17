/**
 * Debug tools (the debug toggle button, the "D" shortcut and the grid coordinates
 * overlay) are for developers only — kids playing on the live site must never see them.
 *
 * A function rather than a module-level constant so it reads NODE_ENV at call time
 * (Next.js still inlines it at build time, so production bundles get a literal `false`).
 */
export function isPuzzleDebugEnabled(): boolean {
  return process.env.NODE_ENV !== 'production';
}
