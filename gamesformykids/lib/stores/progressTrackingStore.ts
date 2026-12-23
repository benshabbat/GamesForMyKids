/**
 * ===============================================
 * Progress Tracking Store — Zustand (persist)
 * ===============================================
 * מנהל היסטוריית משחקים ב-localStorage.
 *
 * מחליף את useState + localStorage ב-useProgressTracking.ts.
 * ה-key הישן: 'gameProgress'  ← שומרים את אותו המפתח ב-persist.
 *
 * currentSession נשאר מחושב מקומית ב-useSessionStats (derived state).
 */

import { makePersistStore } from './createStore';
import type { GameSession } from '@/lib/types/hooks/progress';

/** Cap localStorage growth — keep about the most recent N sessions. */
const MAX_SESSIONS = 200;

/**
 * Drops the oldest session, but never a game's only one: category trophies and progress ask
 * whether each game was ever played, and a few busy days of one game would erase the others.
 */
function dropOldest(sessions: GameSession[]): GameSession[] {
  const counts = new Map<string, number>();
  for (const s of sessions) counts.set(s.gameType, (counts.get(s.gameType) ?? 0) + 1);
  const repeated = sessions.findIndex((s) => counts.get(s.gameType)! > 1);
  return sessions.toSpliced(Math.max(0, repeated), 1);
}

// ── State ──────────────────────────────────────────────────
interface ProgressTrackingState {
  allSessions: GameSession[];
}

// ── Actions ────────────────────────────────────────────────
interface ProgressTrackingActions {
  addSession: (session: GameSession) => void;
}

// ── Store ──────────────────────────────────────────────────
export const useProgressTrackingStore = makePersistStore<ProgressTrackingState & ProgressTrackingActions>(
  'ProgressTrackingStore',
  'gameProgress',
  (set) => ({
    allSessions: [],

    addSession: (session) =>
      set(
        (state) => {
          let next = [...state.allSessions, session];
          while (next.length > MAX_SESSIONS) next = dropOldest(next);
          return { allSessions: next };
        },
        false,
        'progress/addSession',
      ),
  }),
);
