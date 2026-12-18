/**
 * Game sound effects. Both play on the shared audio context (or on the game's
 * own context when one is passed) and stay silent while sound is off.
 */
import { MEMORY_GAME_CONSTANTS } from '../../constants';
import { playTones } from '../audio/playTone';
import { playThemedSound } from './soundThemes';

/** The success sound of the sound theme picked in settings. */
export function playSuccessSound(audioContext?: AudioContext | null): void {
  playThemedSound('success', undefined, audioContext);
}

/** A quick rising sparkle for a matched pair in the memory game. */
export function playMemorySuccessSound(
  audioContext: AudioContext | null,
  frequencies: readonly number[] = MEMORY_GAME_CONSTANTS.SUCCESS_SOUND_FREQUENCIES,
): void {
  playTones(
    frequencies.map((frequency, i) => ({ frequency, at: i * 0.2, duration: 0.08, gain: 0.2, type: 'triangle' as const })),
    audioContext,
  );
}
