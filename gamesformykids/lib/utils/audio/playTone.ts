/**
 * Synthesized tones on the shared audio context. Every sound effect on the
 * site (themed success/wrong/level-up, Simon, bubbles, building, memory) is a
 * list of these, so there is one oscillator helper and one mute check.
 */
import { getSoundContext } from './audioContext';

export interface Tone {
  frequency: number;
  /** Seconds after "now" the tone starts. */
  at?: number;
  /** Seconds. */
  duration: number;
  /** Peak gain, 0–1. */
  gain: number;
  type?: OscillatorType;
  /** Glide to this frequency over the tone's duration. */
  frequencyEnd?: number;
}

const ATTACK = 0.02;

function scheduleTone(ctx: AudioContext, tone: Tone): void {
  const start = ctx.currentTime + (tone.at ?? 0);
  const end = start + tone.duration;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = tone.type ?? 'sine';
  osc.frequency.setValueAtTime(tone.frequency, start);
  if (tone.frequencyEnd !== undefined) osc.frequency.linearRampToValueAtTime(tone.frequencyEnd, end);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(tone.gain, start + Math.min(ATTACK, tone.duration / 2));
  gain.gain.exponentialRampToValueAtTime(0.001, end);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.onended = () => gain.disconnect();
  osc.start(start);
  osc.stop(end + 0.02);
}

/**
 * Plays the tones, silent when sound is off or Web Audio is missing. Safe to
 * call from any event handler. Pass a game's own context to play on it.
 */
export function playTones(tones: readonly Tone[], preferred?: AudioContext | null): void {
  const ctx = getSoundContext(preferred);
  if (!ctx) return;
  try {
    tones.forEach((tone) => scheduleTone(ctx, tone));
  } catch {
    // Audio is a nicety — never break gameplay over it.
  }
}

/** One short sine tone. */
export function playTone(frequency: number, durationMs = 300, volume = 0.18): void {
  playTones([{ frequency, duration: durationMs / 1000, gain: volume }]);
}
