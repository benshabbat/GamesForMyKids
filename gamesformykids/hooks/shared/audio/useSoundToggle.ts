'use client';

import { useEffect } from 'react';
import { create } from 'zustand';
import { setUserMuted } from '@/lib/utils/speech/enhancedSpeechUtils';
import { safeGetItem, safeSetItem } from '@/lib/utils/safeStorage';

const STORAGE_KEY = 'sound_muted';

/**
 * One mute state for every toggle on screen: game pages show the toggle in the
 * top navigation while other pages show the floating one, and both must agree.
 * `hydrated` stays false until the saved choice is read on the client, so the
 * server render and the first client render match (nothing is drawn).
 */
const useMuteStore = create<{ muted: boolean; hydrated: boolean }>(() => ({
  muted: false,
  hydrated: false,
}));

export function useSoundToggle() {
  const muted = useMuteStore((s) => s.muted);
  const mounted = useMuteStore((s) => s.hydrated);

  useEffect(() => {
    if (useMuteStore.getState().hydrated) return;
    const saved = safeGetItem(STORAGE_KEY) === 'true';
    if (saved) setUserMuted(true);
    useMuteStore.setState({ muted: saved, hydrated: true });
  }, []);

  const toggle = () => {
    const newMuted = !useMuteStore.getState().muted;
    useMuteStore.setState({ muted: newMuted });
    setUserMuted(newMuted);
    safeSetItem(STORAGE_KEY, String(newMuted));
    if (newMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  return { mounted, muted, toggle };
}
