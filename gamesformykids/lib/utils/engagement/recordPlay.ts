import { useProgressTrackingStore } from '@/lib/stores/progressTrackingStore';
import { useChildProfileStore } from '@/lib/stores/childProfileStore';
import type { GameSession } from '@/lib/types/hooks/progress';
import type { GameType } from '@/lib/types/core/base';
import { recordGameSession } from './masteryStars';

interface Play {
  gameType: GameType;
  durationSeconds: number;
  score?: number;
  level?: number;
  /** Left out by games without right and wrong answers (arcade, drawing, tools). */
  correctAnswers?: number;
  totalAnswers?: number;
  mistakes?: GameSession['mistakes'];
}

/**
 * The one place a played game is written to the child's history: mastery stars, category
 * trophies, achievements, learning paths and the parent's dashboard all read it from there.
 * It used to be written by the card engine alone, so none of them ever saw the other games.
 */
export function recordPlay({
  gameType,
  durationSeconds,
  score = 0,
  level = 1,
  correctAnswers = 0,
  totalAnswers = 0,
  mistakes = [],
}: Play): void {
  const endTime = new Date();
  const childProfileId = useChildProfileStore.getState().activeProfileId;
  const accuracy = totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;
  useProgressTrackingStore.getState().addSession({
    id: `session_${endTime.getTime()}`,
    gameType,
    startTime: new Date(endTime.getTime() - durationSeconds * 1000),
    endTime,
    score,
    level,
    correctAnswers,
    totalAnswers,
    duration: durationSeconds,
    accuracy,
    mistakes,
    completed: true,
    ...(childProfileId ? { childProfileId } : {}),
  });
  recordGameSession(String(gameType), totalAnswers > 0 ? accuracy : null);
}
