/**
 * Synthesized sound theme packs. No audio files: each sound is a list of tones
 * played on the shared audio context, so they all respect the sound toggle.
 */

import type { SoundTheme } from '@/lib/stores/soundThemeStore';
import { useSoundThemeStore } from '@/lib/stores/soundThemeStore';
import { playTones, type Tone } from '@/lib/utils/audio/playTone';

type SoundType = 'success' | 'wrong' | 'levelUp';

const arpeggio = (
  frequencies: readonly number[],
  step: number,
  rest: Omit<Tone, 'frequency' | 'at'>,
): Tone[] => frequencies.map((frequency, i) => ({ frequency, at: i * step, ...rest }));

const C_MAJOR = [261.63, 329.63, 392.0];

const THEMES: Record<SoundTheme, Record<SoundType, readonly Tone[]>> = {
  // C-major chord, broken
  default: {
    success: arpeggio(C_MAJOR, 0.1, { duration: 0.3, gain: 0.1 }),
    wrong: [{ frequency: 180, frequencyEnd: 120, type: 'sawtooth', duration: 0.25, gain: 0.08 }],
    levelUp: arpeggio([...C_MAJOR, 523.25], 0.12, { duration: 0.35, gain: 0.12 }),
  },
  // Cowbell-like ding + muted thud
  farm: {
    success: [
      { frequency: 587, type: 'triangle', duration: 0.4, gain: 0.12 },
      { frequency: 440, type: 'triangle', at: 0.05, duration: 0.35, gain: 0.08 },
      { frequency: 220, at: 0.1, duration: 0.5, gain: 0.06 },
    ],
    wrong: [{ frequency: 110, frequencyEnd: 90, type: 'square', duration: 0.3, gain: 0.06 }],
    levelUp: arpeggio([392, 523, 659, 784], 0.1, { type: 'triangle', duration: 0.4, gain: 0.1 }),
  },
  // Laser sweeps
  space: {
    success: [
      { frequency: 300, frequencyEnd: 900, type: 'sawtooth', duration: 0.25, gain: 0.07 },
      { frequency: 600, at: 0.2, duration: 0.3, gain: 0.06 },
    ],
    wrong: [{ frequency: 800, frequencyEnd: 200, type: 'sawtooth', duration: 0.25, gain: 0.07 }],
    levelUp: [
      { frequency: 200, frequencyEnd: 1200, type: 'sawtooth', duration: 0.6, gain: 0.08 },
      { frequency: 400, frequencyEnd: 800, at: 0.15, duration: 0.5, gain: 0.06 },
      { frequency: 800, frequencyEnd: 1600, at: 0.3, duration: 0.4, gain: 0.04 },
    ],
  },
  // Bird chirps
  jungle: {
    success: [
      { frequency: 1200, frequencyEnd: 1800, duration: 0.12, gain: 0.08 },
      { frequency: 1000, frequencyEnd: 1400, at: 0.15, duration: 0.12, gain: 0.07 },
      { frequency: 800, frequencyEnd: 1000, at: 0.3, duration: 0.15, gain: 0.06 },
    ],
    wrong: [{ frequency: 600, frequencyEnd: 300, duration: 0.2, gain: 0.07 }],
    levelUp: [1200, 1400, 1600, 2000].map((frequency, i) => ({
      frequency, frequencyEnd: frequency * 1.3, at: i * 0.1, duration: 0.2, gain: 0.07,
    })),
  },
};

/** Plays a feedback sound in the given theme, or in the one picked in settings. */
export function playThemedSound(
  type: SoundType,
  theme: SoundTheme = useSoundThemeStore.getState().theme,
  preferred?: AudioContext | null,
): void {
  playTones(THEMES[theme][type], preferred);
}
