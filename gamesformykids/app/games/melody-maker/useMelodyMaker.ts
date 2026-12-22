'use client';
import { useRef, useEffect } from 'react';
import { useMelodyMakerStore } from './melodyMakerStore';
import { MELODY_MAKER_SONGS } from '@/lib/constants/melodyMakerSongs';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';
import { getSoundContext } from '@/lib/utils/audio/audioContext';
import { isSoundMuted, useSoundMuteStore } from '@/lib/audio/soundMute';

const NOTE_FREQUENCIES: number[] = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25];
export const NOTE_NAMES_HE: string[] = ['דּוֹ', 'רֵה', 'מִי', 'פָּה', 'סוֹל', 'לָה', 'סִי', 'דּוֹ'];
export const NOTE_COLORS: string[] = [
  'bg-red-500 hover:bg-red-400 active:bg-red-600 text-gray-900',
  'bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-gray-900',
  'bg-yellow-500 hover:bg-yellow-400 active:bg-yellow-600 text-gray-900',
  'bg-green-500 hover:bg-green-400 active:bg-green-600 text-gray-900',
  'bg-teal-500 hover:bg-teal-400 active:bg-teal-600 text-gray-900',
  'bg-blue-500 hover:bg-blue-400 active:bg-blue-600 text-gray-900',
  'bg-indigo-500 hover:bg-indigo-400 active:bg-indigo-600 text-white',
  'bg-pink-500 hover:bg-pink-400 active:bg-pink-600 text-gray-900',
];

function playOscillator(ctx: AudioContext, freq: number, startTime: number, duration: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, startTime);
  gain.gain.setValueAtTime(0.5, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.01);
}

export function useMelodyMaker() {
  const store = useMelodyMakerStore();
  const audioCtxRef = useRef<AudioContext | null>(null);
  const playbackTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const previewTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => {
    clearTimeout(playbackTimerRef.current);
    previewTimersRef.current.forEach(clearTimeout);
    // Each visit made a new AudioContext and never closed it; browsers cap how many can be open.
    void audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    // The store outlives the page and the timers that would have cleared these were just
    // cancelled: leaving mid-playback kept "play" disabled on the next visit, and leaving
    // mid-preview kept a key lit.
    const { setPlayingBack, setFlashingKey } = useMelodyMakerStore.getState();
    setPlayingBack(false);
    setFlashingKey(null);
  }, []);

  // Muting drops notes already scheduled (a song preview or a playback in progress).
  useEffect(() => useSoundMuteStore.subscribe((state) => {
    if (!state.muted) return;
    void audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
  }), []);

  /** This game's own context (closed on leave, so scheduled notes stop), or null while muted. */
  const getCtx = (): AudioContext | null => {
    if (isSoundMuted()) return null;
    if (!audioCtxRef.current) {
      try { audioCtxRef.current = new AudioContext(); } catch { return null; }
    }
    return getSoundContext(audioCtxRef.current);
  };

  const tapKey = (noteIndex: number) => {
    const ctx = getCtx();
    const freq = NOTE_FREQUENCIES[noteIndex] ?? 261.63;
    if (ctx) playOscillator(ctx, freq, ctx.currentTime, 0.5);
    speakHebrew(NOTE_NAMES_HE[noteIndex] ?? '');

    const { isRecording, addToRecording, mode, selectedSong, songProgress, advanceSong, setSongComplete } =
      useMelodyMakerStore.getState();

    if (isRecording) {
      addToRecording(noteIndex);
    }

    if (mode === 'learning' && selectedSong !== null) {
      const song = MELODY_MAKER_SONGS[selectedSong];
      if (!song) return;
      const expected = song.notes[songProgress];
      if (noteIndex === expected) {
        const next = songProgress + 1;
        if (next >= song.notes.length) {
          setSongComplete(true);
        } else {
          advanceSong();
        }
      }
    }
  };

  const playbackRecording = () => {
    const { recording, isPlayingBack, setPlayingBack } = useMelodyMakerStore.getState();
    if (recording.length === 0 || isPlayingBack) return;
    setPlayingBack(true);
    const ctx = getCtx();
    if (ctx) {
      const now = ctx.currentTime;
      recording.forEach((noteIndex, i) => {
        const freq = NOTE_FREQUENCIES[noteIndex] ?? 261.63;
        playOscillator(ctx, freq, now + i * 0.6, 0.5);
      });
    }
    clearTimeout(playbackTimerRef.current);
    playbackTimerRef.current = setTimeout(() => setPlayingBack(false), recording.length * 600 + 200);
  };

  const previewSong = (songIndex: number) => {
    const song = MELODY_MAKER_SONGS[songIndex];
    if (!song) return;
    const { setFlashingKey } = useMelodyMakerStore.getState();
    const ctx = getCtx();
    const now = ctx?.currentTime ?? 0;
    previewTimersRef.current.forEach(clearTimeout);
    previewTimersRef.current = [];
    song.notes.forEach((noteIndex, i) => {
      const freq = NOTE_FREQUENCIES[noteIndex] ?? 261.63;
      if (ctx) playOscillator(ctx, freq, now + i * 0.65, 0.5);
      previewTimersRef.current.push(setTimeout(() => setFlashingKey(noteIndex), i * 650));
    });
    previewTimersRef.current.push(setTimeout(() => setFlashingKey(null), song.notes.length * 650 + 200));
  };

  return { ...store, tapKey, playbackRecording, previewSong };
}
