'use client';
import { useSyncExternalStore } from 'react';
import {
  isAccessibilityFlagOn,
  setAccessibilityFlag,
  type AccessibilityFlag,
} from '@/lib/utils/accessibilityFlags';

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => { listeners.delete(onChange); };
}

/**
 * One accessibility mode (colorblind, reduced motion, high contrast, dyslexia)
 * as `[enabled, toggle]`. Reads the live <html data-*> flag, so every switch
 * for the same mode stays in step; the server render treats it as off.
 */
export function useAccessibilityFlag(flag: AccessibilityFlag) {
  const enabled = useSyncExternalStore(subscribe, () => isAccessibilityFlagOn(flag), () => false);

  const toggle = () => {
    setAccessibilityFlag(flag, !enabled);
    listeners.forEach((notify) => notify());
  };

  return [enabled, toggle] as const;
}
