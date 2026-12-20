import 'server-only';
import type { createClient } from '@/lib/supabase/server';
import { logError } from '@/lib/utils/errorUtils';

const MAX_POINTS_PER_STORY = 200;

const GAME_TYPE = 'story-agent';

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

/**
 * Persists the points Gemini decided to award onto the child's story-agent
 * progress row, and returns the new balance.
 *
 * Anonymous players get the celebration but nothing to persist to — the game is
 * deliberately playable without an account, so this reports the awarded amount
 * without a stored balance rather than failing the request.
 *
 * The award is clamped: `points` comes from a model function call, and a model
 * is not a trustworthy source for a number that lands in the database.
 */
export async function awardPointsToUser(
  supabase: SupabaseServerClient,
  userId: string | null,
  points: number,
): Promise<{ status: string; newPointsBalance: number }> {
  const safePoints = Number.isFinite(points)
    ? Math.min(Math.max(Math.round(points), 0), MAX_POINTS_PER_STORY)
    : 0;

  if (!userId) {
    return { status: 'not-persisted', newPointsBalance: safePoints };
  }

  try {
    const { data: existing } = await supabase
      .from('game_progress')
      .select('score, best_score')
      .eq('user_id', userId)
      .eq('game_type', GAME_TYPE)
      .maybeSingle();

    const newScore = (existing?.score ?? 0) + safePoints;

    const { error } = await supabase.from('game_progress').upsert(
      {
        user_id: userId,
        game_type: GAME_TYPE,
        score: newScore,
        last_score: safePoints,
        best_score: Math.max(existing?.best_score ?? 0, safePoints),
        last_played_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,game_type' },
    );

    if (error) throw error;

    return { status: 'success', newPointsBalance: newScore };
  } catch (error) {
    // A points-write failure must not lose the child their story ending.
    logError('[Story Agent] Failed to persist awarded points:', error);
    return { status: 'not-persisted', newPointsBalance: safePoints };
  }
}
