import { userMuted } from '@/lib/utils/speech/voiceSelector';
import { safeGetItem } from '@/lib/utils/safeStorage';

let ctx: AudioContext | null = null;

function isMuted(): boolean {
  // `userMuted` is only synced once a sound toggle has mounted, so also read the persisted flag.
  return userMuted || safeGetItem('sound_muted') === 'true';
}

/**
 * Plays one short sine tone with Web Audio. Silent when the global sound setting is muted or
 * when Web Audio is unavailable. Safe to call from any event handler (lazily creates the context).
 */
export function playTone(frequency: number, durationMs = 300, volume = 0.18): void {
  if (typeof window === 'undefined' || isMuted()) return;
  try {
    const Ctor = window.AudioContext
      ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    ctx ??= new Ctor();
    if (ctx.state === 'suspended') void ctx.resume();
    const start = ctx.currentTime;
    const end = start + durationMs / 1000;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, end);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(end + 0.02);
  } catch {
    // Audio is a nicety — never break gameplay over it.
  }
}
