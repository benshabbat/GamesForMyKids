/**
 * ===============================================
 * Display Settings Store — Zustand + persist
 * ===============================================
 * Nikud, real photos, English labels and holiday themes on game cards.
 * (Sound on/off lives in lib/audio/soundMute.ts.)
 *
 * שימוש:
 *   import { useAudioSettingsStore } from '@/lib/stores';
 *   const showNikud = useAudioSettingsStore((s) => s.showNikud);
 */

import { makePersistStore } from './createStore';

// ── Types ──────────────────────────────────────────────────
interface AudioSettingsState {
  showNikud: boolean;
  showRealPhotos: boolean;
  showEnglish: boolean;
  holidayThemesEnabled: boolean;
}

interface AudioSettingsActions {
  toggleNikud: () => void;
  toggleRealPhotos: () => void;
  toggleEnglish: () => void;
  toggleHolidayThemes: () => void;
  saveSettings: (partial: Partial<AudioSettingsState>) => void;
  resetToDefaults: () => void;
}

const DEFAULTS: AudioSettingsState = {
  showNikud: false,
  showRealPhotos: false,
  showEnglish: false,
  holidayThemesEnabled: true,
};

// ── Store ──────────────────────────────────────────────────
export const useAudioSettingsStore = makePersistStore<AudioSettingsState & AudioSettingsActions>(
  'AudioSettingsStore',
  'games-audio-settings',
  (set) => ({
    ...DEFAULTS,

    saveSettings: (partial) =>
      set((s) => ({ ...s, ...partial }), false, 'audio/saveSettings'),

    toggleNikud: () =>
      set((s) => ({ showNikud: !s.showNikud }), false, 'audio/toggleNikud'),

    toggleRealPhotos: () =>
      set((s) => ({ showRealPhotos: !s.showRealPhotos }), false, 'audio/toggleRealPhotos'),

    toggleEnglish: () =>
      set((s) => ({ showEnglish: !s.showEnglish }), false, 'audio/toggleEnglish'),

    toggleHolidayThemes: () =>
      set((s) => ({ holidayThemesEnabled: !s.holidayThemesEnabled }), false, 'audio/toggleHolidayThemes'),

    resetToDefaults: () => set(DEFAULTS, false, 'audio/resetToDefaults'),
  }),
  { version: 2 },
);
