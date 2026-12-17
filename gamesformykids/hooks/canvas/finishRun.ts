import type { useGameCompletion } from '@/hooks/shared/progress';

type SaveRef = ReturnType<typeof useGameCompletion>['saveGameResultRef'];

interface RunState {
  phase: string;
  startTime: number;
}

interface FinishRunOptions {
  score: number;
  level?: number;
  /** Phase the run moves to ('dead' by default). */
  endPhase?: string;
  /** Store update (endGame / setGameResult / …) — runs after the result is saved. */
  onEnd?: () => void;
}

/**
 * End-of-run block shared by the canvas arcade games: moves the run out of
 * 'playing', saves the result and lets the game update its store.
 *
 * It only acts while `s.phase === 'playing'`, so a second end condition in the same tick
 * (timer + life loss, two asteroids, two bricks…) is a no-op instead of a double save.
 * Returns whether this call ended the run.
 */
export function finishRun(s: RunState, saveRef: SaveRef, opts: FinishRunOptions): boolean {
  if (s.phase !== 'playing') return false;
  s.phase = opts.endPhase ?? 'dead';
  saveRef.current({
    score: opts.score,
    level: opts.level ?? 1,
    durationSeconds: Math.round((Date.now() - s.startTime) / 1000),
  });
  opts.onEnd?.();
  return true;
}
