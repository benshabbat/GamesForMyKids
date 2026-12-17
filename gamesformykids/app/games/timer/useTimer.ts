'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import { speakHebrew } from '@/lib/utils/speech/speaker';

export const PRESETS = [
  { label: '30 שנ׳', seconds: 30 },
  { label: '1 דקה', seconds: 60 },
  { label: '2 דק׳', seconds: 120 },
  { label: '3 דק׳', seconds: 180 },
  { label: '5 דק׳', seconds: 300 },
  { label: '10 דק׳', seconds: 600 },
];

export function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/** How often the display is refreshed. Shorter than a second so each new second shows up on time. */
const TICK_MS = 250;
/** Longest timer the minutes / seconds inputs can set (99:59). */
const MAX_MINUTES = 99;

/** Whole seconds to show for `ms` milliseconds left: 59.3s left still reads 1:00 → 0:59 at 59s. */
export function secondsLeft(ms: number): number {
  return Math.max(0, Math.ceil(ms / 1000));
}

/** Seconds for the custom-time inputs, clamped to 0–99 minutes and 0–59 seconds (NaN counts as 0). */
export function customSeconds(customMin: string, customSec: string): number {
  const clamp = (v: number, max: number) => (Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : 0);
  return clamp(parseInt(customMin || '0', 10), MAX_MINUTES) * 60 + clamp(parseInt(customSec || '0', 10), 59);
}

export function useTimer() {
  const [total, setTotal]         = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [running, setRunning]     = useState(false);
  const [done, setDone]           = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // The countdown runs against the clock, not by counting interval ticks: browsers slow
  // intervals down in a background tab or on a locked phone, which made a 5-minute timer
  // run long. `remainingMsRef` is the exact time left while paused; `endAtRef` while running.
  const remainingMsRef = useRef(60_000);
  const endAtRef = useRef(0);

  const clear = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
  }, []);

  useEffect(() => clear, [clear]);

  const start = useCallback(() => {
    if (remainingMsRef.current <= 0) return;
    clear();
    setDone(false);
    setRunning(true);
    endAtRef.current = Date.now() + remainingMsRef.current;
    intervalRef.current = setInterval(() => {
      const ms = Math.max(0, endAtRef.current - Date.now());
      remainingMsRef.current = ms;
      setRemaining(secondsLeft(ms));
      if (ms === 0) {
        clear();
        setRunning(false);
        setDone(true);
        speakHebrew('הַזְּמַן נִגְמַר!');
      }
    }, TICK_MS);
  }, [clear]);

  const pause = useCallback(() => {
    if (intervalRef.current) remainingMsRef.current = Math.max(0, endAtRef.current - Date.now());
    clear();
    setRunning(false);
  }, [clear]);

  const setTime = useCallback((seconds: number) => {
    clear();
    remainingMsRef.current = seconds * 1000;
    setRunning(false);
    setDone(false);
    setRemaining(seconds);
  }, [clear]);

  const reset = useCallback(() => setTime(total), [setTime, total]);

  const selectPreset = useCallback((seconds: number) => {
    setTotal(seconds);
    setTime(seconds);
  }, [setTime]);

  const applyCustom = useCallback((customMin: string, customSec: string) => {
    const t = customSeconds(customMin, customSec);
    if (t > 0) selectPreset(t);
  }, [selectPreset]);

  const toggleFullscreen = useCallback(() => {
    // iPhone Safari has no element fullscreen API at all — calling it threw a TypeError.
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.()?.catch(() => {});
    } else {
      document.exitFullscreen?.()?.catch(() => {});
    }
  }, []);

  const pct = total > 0 ? (remaining / total) * 100 : 0;
  const warning = remaining <= 10 && remaining > 0 && !done;
  const progressColor = done ? '#22c55e' : warning ? '#ef4444' : '#60a5fa';

  return {
    total, remaining, running, done,
    start, pause, reset, selectPreset, applyCustom, toggleFullscreen,
    pct, warning, progressColor,
  };
}
