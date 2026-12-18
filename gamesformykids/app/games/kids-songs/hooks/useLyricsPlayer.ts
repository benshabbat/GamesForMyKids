'use client';
import { useState, useCallback, useEffect, useRef } from 'react';
import type { SongData } from '../data/songs';
import { createHebrewUtterance } from '@/lib/utils/speech/speaker';
import { isSoundMuted } from '@/lib/audio/soundMute';

interface Options {
  song: SongData;
  onFinish: () => void;
}

export function useLyricsPlayer({ song, onFinish }: Options) {
  const [lineIdx, setLineIdx] = useState(0);
  const [wordIdx, setWordIdx] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** The line being spoken now. Events from any other (cancelled) utterance are ignored. */
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const cancel = useCallback(() => {
    // Forget the current line first: Safari fires `end` on a cancelled utterance, which would
    // otherwise schedule the next line — even after the child has left the song.
    utterRef.current = null;
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const advance = useCallback((idx: number) => {
    cancel();
    if (idx >= song.lines.length) {
      onFinishRef.current();
      return;
    }
    setLineIdx(idx);
    setWordIdx(-1);
    setPlaying(true);

    const line = song.lines[idx] ?? '';
    // Sing the pointed line when there is one; it has the same words, so the highlight lines up.
    const spokenLine = song.linesNikud?.[idx] ?? line;
    const words = spokenLine.split(' ');

    const wordStarts: number[] = [];
    let pos = 0;
    for (const word of words) {
      wordStarts.push(pos);
      pos += word.length + 1;
    }

    // No speech engine (some in-app browsers) or sound is off: show the line and let the child tap "next".
    if (isSoundMuted() || typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      setPlaying(false);
      return;
    }

    const utter = createHebrewUtterance(spokenLine);
    utterRef.current = utter;

    utter.onboundary = (e: SpeechSynthesisEvent) => {
      if (utterRef.current !== utter || e.name !== 'word') return;
      let found = 0;
      for (let i = wordStarts.length - 1; i >= 0; i--) {
        if ((wordStarts[i] ?? 0) <= e.charIndex) { found = i; break; }
      }
      setWordIdx(found);
    };

    utter.onend = () => {
      if (utterRef.current !== utter) return;
      utterRef.current = null;
      setWordIdx(-1);
      setPlaying(false);
      timerRef.current = setTimeout(() => advance(idx + 1), 1000);
    };

    utter.onerror = () => {
      if (utterRef.current === utter) setPlaying(false);
    };
    window.speechSynthesis.speak(utter);
  }, [cancel, song]);

  useEffect(() => {
    advance(0);
    return cancel;
  }, [advance, cancel]);

  const handleReplay = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    advance(lineIdx);
  }, [advance, lineIdx]);

  const handleNext = useCallback(() => {
    cancel();
    if (lineIdx + 1 >= song.lines.length) {
      onFinishRef.current();
    } else {
      advance(lineIdx + 1);
    }
  }, [cancel, advance, lineIdx, song.lines.length]);

  return { lineIdx, wordIdx, playing, cancel, handleReplay, handleNext };
}
