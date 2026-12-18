/**
 * The one "sound off" switch for the whole site: speech, sound effects and
 * background music all check it. The floating toggle, the in-game toggle and
 * the profile's "game sounds" setting all write to it, so they always agree.
 *
 * `hydrated` stays false until the saved choice is read on the client. The
 * toggles draw nothing until then, so the server render and the first client
 * render match.
 */
import { create } from 'zustand';
import { safeGetItem, safeSetItem } from '@/lib/utils/safeStorage';

const STORAGE_KEY = 'sound_muted';

export const useSoundMuteStore = create<{ muted: boolean; hydrated: boolean }>(() => ({
  muted: false,
  hydrated: false,
}));

/** Reads the saved choice once, on the client. */
export function hydrateSoundMute(): void {
  if (typeof window === 'undefined' || useSoundMuteStore.getState().hydrated) return;
  useSoundMuteStore.setState({ muted: safeGetItem(STORAGE_KEY) === 'true', hydrated: true });
}

/** True when sound is off. Safe to call from any handler, before any toggle has mounted. */
export function isSoundMuted(): boolean {
  hydrateSoundMute();
  return useSoundMuteStore.getState().muted;
}

/** Turns sound off or on everywhere, and remembers the choice. */
export function setSoundMuted(muted: boolean): void {
  useSoundMuteStore.setState({ muted, hydrated: true });
  safeSetItem(STORAGE_KEY, String(muted));
}
