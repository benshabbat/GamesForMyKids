/**
 * Recorded sounds (animals, weather, home, instruments) from /public/sounds,
 * played on the shared audio context so they follow the site's sound switch.
 * The files and their licence are listed in public/sounds/CREDITS.md.
 */
import { getAudioContext, getSoundContext } from './audioContext';

export interface SoundFileSpec {
  /** File name in /public/sounds, without ".mp3". */
  readonly file: string;
  /**
   * One hit per entry, at this playback rate, `gap` seconds apart:
   * [1, 1] barks twice, [1, 1.26, 1.5] plays a single note as a short tune.
   */
  readonly rates?: readonly number[];
  /** Seconds between hits. */
  readonly gap?: number;
}

/** Long ambient clips (rain, crickets) are cut here, with a short fade. */
const MAX_SECONDS = 4;
const FADE_SECONDS = 0.3;
const DEFAULT_GAP = 0.4;

const buffers = new Map<string, Promise<AudioBuffer | null>>();
let playing: { stop: () => void } | null = null;

export const soundFileUrl = (file: string) => `/sounds/${file}.mp3`;

function load(ctx: AudioContext, file: string): Promise<AudioBuffer | null> {
  let pending = buffers.get(file);
  if (!pending) {
    pending = fetch(soundFileUrl(file))
      .then((res) => (res.ok ? res.arrayBuffer() : Promise.reject(new Error(`${res.status} ${file}`))))
      .then((data) => ctx.decodeAudioData(data))
      .catch(() => {
        buffers.delete(file); // let a later tap try again (e.g. after going back online)
        return null;
      });
    buffers.set(file, pending);
  }
  return pending;
}

/** Fetches and decodes clips ahead of time, so the first tap plays at once. */
export function preloadSoundFiles(files: readonly string[]): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  files.forEach((file) => void load(ctx, file));
}

/** Stops the clip that is playing, if any. */
export function stopSoundFile(): void {
  playing?.stop();
}

/**
 * Plays a clip, cutting off the one before it. Resolves when it ends:
 * true if it played, false when sound is off or the file could not be loaded.
 */
export async function playSoundFile(
  spec: SoundFileSpec | string,
  preferred?: AudioContext | null,
): Promise<boolean> {
  const { file, rates = [1], gap = DEFAULT_GAP } = typeof spec === 'string' ? { file: spec } : spec;
  const ctx = getSoundContext(preferred);
  if (!ctx) return false;
  const buffer = await load(ctx, file);
  if (!buffer) return false;

  stopSoundFile();
  const out = ctx.createGain();
  out.connect(ctx.destination);
  const start = ctx.currentTime + 0.02;
  const natural = Math.max(...rates.map((rate, i) => i * gap + buffer.duration / rate));
  const end = start + Math.min(natural, MAX_SECONDS);
  if (natural > MAX_SECONDS) {
    out.gain.setValueAtTime(1, end - FADE_SECONDS);
    out.gain.linearRampToValueAtTime(0, end);
  }

  const sources = rates.map((rate, i) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    source.connect(out);
    source.start(start + i * gap);
    source.stop(end);
    return source;
  });

  return new Promise<boolean>((resolve) => {
    let left = sources.length;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (playing === handle) playing = null;
      out.disconnect();
      resolve(true);
    };
    const handle = {
      stop: () => {
        sources.forEach((source) => {
          try { source.stop(); } catch { /* already stopped */ }
        });
        finish();
      },
    };
    playing = handle;
    sources.forEach((source) => {
      source.onended = () => {
        left -= 1;
        if (left === 0) finish();
      };
    });
  });
}
