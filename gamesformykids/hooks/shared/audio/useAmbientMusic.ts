'use client';

import { useEffect, useCallback } from 'react';
import { create } from 'zustand';
import { safeGetItem, safeSetItem } from '@/lib/utils/safeStorage';
import { useSoundMuteStore } from '@/lib/audio/soundMute';
import { getAudioContext } from '@/lib/utils/audio/audioContext';

const LS_KEY = 'gfk_music_enabled';

// C-major pentatonic: C4, E4, G4, A4 — gentle looping arpeggio
const NOTES = [261.63, 329.63, 392.0, 440.0];
const NOTE_DURATION = 0.45; // seconds per note
const NOTE_GAP      = 0.05; // seconds between notes

/**
 * Background music on/off, shared by the in-game toggle and the profile setting.
 * Starts false on the server and the first client render; the saved choice is
 * read after mount.
 */
const useMusicStore = create<{ enabled: boolean; hydrated: boolean }>(() => ({
  enabled: false,
  hydrated: false,
}));

/** Turns background music on or off everywhere, and remembers the choice. */
export function setAmbientMusicEnabled(enabled: boolean): void {
  useMusicStore.setState({ enabled, hydrated: true });
  safeSetItem(LS_KEY, String(enabled));
}

/**
 * Schedules a looping arpeggio using Web Audio API oscillators.
 * Returns a stop function.
 */
function startAmbientLoop(ctx: AudioContext): () => void {
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.06, ctx.currentTime); // quiet
  masterGain.connect(ctx.destination);

  let noteIndex = 0;
  let nextTime  = ctx.currentTime + 0.1;

  function scheduleNote() {
    if (stopped) return;
    // A suspended context (tab hidden, or no tap yet) doesn't advance: wait instead of piling up notes.
    if (ctx.state === 'running') {
      if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05;
      const freq     = NOTES[noteIndex % NOTES.length]!;
      const osc      = ctx.createOscillator();
      const env      = ctx.createGain();
      osc.type       = 'sine';
      osc.frequency.setValueAtTime(freq, nextTime);
      env.gain.setValueAtTime(0, nextTime);
      env.gain.linearRampToValueAtTime(1, nextTime + 0.04);
      env.gain.setValueAtTime(1, nextTime + NOTE_DURATION - 0.06);
      env.gain.linearRampToValueAtTime(0, nextTime + NOTE_DURATION);
      osc.connect(env);
      env.connect(masterGain);
      osc.onended = () => env.disconnect();
      osc.start(nextTime);
      osc.stop(nextTime + NOTE_DURATION);
      noteIndex++;
      nextTime += NOTE_DURATION + NOTE_GAP;
    }

    // Schedule next note ~100ms before it plays (lookahead scheduling)
    const delay = Math.max(50, (nextTime - ctx.currentTime - 0.1) * 1000);
    timer = setTimeout(scheduleNote, delay);
  }

  scheduleNote();

  return () => {
    stopped = true;
    clearTimeout(timer);
    masterGain.gain.setValueAtTime(masterGain.gain.value, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
    setTimeout(() => masterGain.disconnect(), 400);
  };
}

export function useAmbientMusic() {
  const enabled = useMusicStore((s) => s.enabled);
  const muted = useSoundMuteStore((s) => s.muted);

  useEffect(() => {
    if (!useMusicStore.getState().hydrated) {
      useMusicStore.setState({ enabled: safeGetItem(LS_KEY) === 'true', hydrated: true });
    }
  }, []);

  // Plays while enabled and sound is on; stops on mute, toggle-off and unmount.
  useEffect(() => {
    if (!enabled || muted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    return startAmbientLoop(ctx);
  }, [enabled, muted]);

  const toggle = useCallback(() => {
    setAmbientMusicEnabled(!useMusicStore.getState().enabled);
  }, []);

  return { enabled, toggle };
}
