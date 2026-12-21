'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useScreenTimeStore } from '@/lib/stores/screenTimeStore';
import { countLabel, joinWithAnd } from '@/lib/utils/hebrewText';

const CHECK_INTERVAL_MS = 60_000; // check every minute
const EXTENSION_MS = 5 * 60_000;

function minutesSince(startMs: number): number {
  return Math.floor((Date.now() - startMs) / 60_000);
}

/** Minutes counted against the limit; an extension gives the child 5 extra minutes. */
function getCountedMinutes(startMs: number | null, extended: boolean): number {
  if (!startMs) return 0;
  return minutesSince(startMs - (extended ? EXTENSION_MS : 0));
}

const MINUTES = { one: 'דקה אחת', many: 'דקות' };
const HOURS = { one: 'שעה', two: 'שעתיים', many: 'שעות' };

/** "35 דקות" / "שעתיים ו-5 דקות" label for the real time played (extension not counted). */
export function formatPlayTime(startMs: number | null): string {
  if (!startMs) return '0 דקות';
  const mins = minutesSince(startMs);
  if (mins < 60) return countLabel(mins, MINUTES);
  const h = countLabel(Math.floor(mins / 60), HOURS);
  const m = mins % 60;
  return m > 0 ? joinWithAnd(h, countLabel(m, MINUTES)) : h;
}

/**
 * Parental screen-time limit: records when the day's session started, checks
 * once a minute whether the limit has been reached, and offers a one-time
 * 5-minute extension or going home. Going home does NOT restart the clock —
 * that let a child tap "finish" and get the full limit again. Games stay
 * locked until midnight, or until a parent raises/removes the limit in settings.
 */
export function useScreenTimeLimit() {
  const router = useRouter();
  const {
    timeLimitMinutes,
    sessionStartMs,
    extended,
    ensureSessionStart,
    extend5Minutes,
  } = useScreenTimeStore();

  const [expired, setExpired] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    ensureSessionStart();
  }, [ensureSessionStart]);

  useEffect(() => {
    if (!timeLimitMinutes || dismissed) return;

    const check = () => {
      const { sessionStartMs: start, extended: ext } = useScreenTimeStore.getState();
      if (getCountedMinutes(start, ext) >= timeLimitMinutes) setExpired(true);
    };

    check(); // immediate check on mount
    const id = setInterval(check, CHECK_INTERVAL_MS);
    return () => clearInterval(id);
  }, [timeLimitMinutes, dismissed]);

  const extend = () => {
    extend5Minutes();
    setExpired(false);
    setDismissed(false);
  };

  const finish = () => {
    setDismissed(true);
    router.push('/');
  };

  return {
    isTimeUp: expired && !dismissed,
    sessionStartMs,
    canExtend: !extended,
    extend,
    finish,
  };
}
