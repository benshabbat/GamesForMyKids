/**
 * One Web Audio context for every sound effect and the background music.
 *
 * Browsers cap how many contexts a page may open. A context created before the
 * child has touched the page starts "suspended", and iOS only lets it resume
 * from inside a touch handler, so the first tap or key press anywhere resumes it.
 */
import { isSoundMuted } from '@/lib/audio/soundMute';

let ctx: AudioContext | null = null;
let unlockInstalled = false;

const UNLOCK_EVENTS = ['pointerdown', 'touchend', 'keydown'] as const;

function resume(context: AudioContext): void {
  if (context.state === 'suspended') void context.resume().catch(() => {});
}

function installGestureUnlock(): void {
  if (unlockInstalled) return;
  unlockInstalled = true;
  const unlock = () => {
    if (!ctx) return;
    resume(ctx);
    if (ctx.state === 'running') {
      UNLOCK_EVENTS.forEach((type) => window.removeEventListener(type, unlock, true));
      unlockInstalled = false;
    }
  };
  UNLOCK_EVENTS.forEach((type) => window.addEventListener(type, unlock, { capture: true, passive: true }));
}

/** The shared context, created on first use. Null on the server or without Web Audio. */
export function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx || ctx.state === 'closed') {
    const Ctor = window.AudioContext
      ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      ctx = new Ctor();
    } catch {
      return null;
    }
  }
  resume(ctx);
  if (ctx.state !== 'running') installGestureUnlock();
  return ctx;
}

/**
 * The context to play a sound on right now, or null when sound is off.
 * Pass a game's own context to use it instead of the shared one.
 */
export function getSoundContext(preferred?: AudioContext | null): AudioContext | null {
  if (isSoundMuted()) return null;
  if (preferred && preferred.state !== 'closed') {
    resume(preferred);
    return preferred;
  }
  return getAudioContext();
}
