'use client';
import { useState, useSyncExternalStore } from 'react';

function subscribeToStorage(onChange: () => void) {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
}

function hasSeen(storageKey: string): boolean {
  try {
    return Boolean(localStorage.getItem(storageKey));
  } catch {
    // Storage blocked (private mode, quota): treat as seen rather than nag on every visit.
    return true;
  }
}

/**
 * A multi-step intro shown once per device: visible until the player finishes
 * or skips it, after which `storageKey` is set and it never shows again.
 *
 * Reads the flag with useSyncExternalStore so the server render (and the
 * hydration pass) treat it as already seen — the dialog appears right after
 * hydration, never in the prerendered HTML.
 */
export function useStepTutorial(storageKey: string, totalSteps: number) {
  const seen = useSyncExternalStore(subscribeToStorage, () => hasSeen(storageKey), () => true);
  const [dismissed, setDismissed] = useState(false);
  const [step, setStep] = useState(0);

  const close = () => {
    try { localStorage.setItem(storageKey, '1'); } catch {}
    setDismissed(true);
  };

  const next = () => {
    if (step < totalSteps - 1) setStep((s) => s + 1);
    else close();
  };

  const prev = () => setStep((s) => Math.max(0, s - 1));

  return {
    step,
    visible: !seen && !dismissed,
    next,
    prev,
    close,
  };
}
