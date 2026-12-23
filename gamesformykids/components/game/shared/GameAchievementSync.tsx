'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/shared/auth/useAuth';
import { useProgressTrackingStore } from '@/lib/stores/progressTrackingStore';
import { useAchievementsStore } from '@/lib/stores/achievementsStore';
import { useUIStore } from '@/lib/stores';
import {
  checkAchievements,
  getLocalAchievementTypes,
  saveLocalAchievementType,
} from '@/lib/utils/engagement/checkAchievements';
import { findAchievement, insertAchievement } from '@/lib/supabase/achievements';

/**
 * Mounts once in games layout. Subscribes to progressTrackingStore and
 * awards achievements whenever a new session is added.
 * Works for both logged-in users (Supabase) and guests (localStorage).
 */
export default function GameAchievementSync() {
  const { user } = useAuth();
  const { prependAchievement } = useAchievementsStore();
  const addNotification = useUIStore((s) => s.addNotification);

  useEffect(() => {
    const unsub = useProgressTrackingStore.subscribe((state, prev) => {
      const sessions = state.allSessions;
      const newSession = sessions[sessions.length - 1];
      // Not by length: the history is capped, and once full its length never grows again.
      if (!newSession || newSession === prev.allSessions[prev.allSessions.length - 1]) return;

      const alreadyEarned = user
        ? new Set<string>() // Supabase handles idempotency via findAchievement
        : getLocalAchievementTypes();

      const earned = checkAchievements(sessions, newSession, alreadyEarned);

      for (const a of earned) {
        const notify = () =>
          addNotification(`${a.icon} הישג חדש: ${a.name}! ${a.description}`, 'success');

        if (user) {
          findAchievement(user.id, a.type, a.gameType).then((existing) => {
            if (existing) return;
            insertAchievement(user.id, {
              achievement_type: a.type,
              achievement_name: a.name,
              description: a.description,
              icon: a.icon,
              game_type: a.gameType || null,
              metadata: {},
            }).then((row) => {
              // Toast only for a genuinely new achievement (a null row means it already existed).
              if (!row) return;
              prependAchievement(row);
              notify();
            }).catch(() => {});
          }).catch(() => {});
        } else {
          notify();
          saveLocalAchievementType(a.type);
        }
      }
    });

    return unsub;
  }, [user, prependAchievement, addNotification]);

  return null;
}
