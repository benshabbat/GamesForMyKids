// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLyricsPlayer } from '@/app/games/kids-songs/hooks/useLyricsPlayer';
import type { SongData } from '@/app/games/kids-songs/data/songs';

class FakeUtterance {
  text: string; lang = ''; rate = 1;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onboundary: ((e: unknown) => void) | null = null;
  constructor(text: string) { this.text = text; }
}

const spoken: FakeUtterance[] = [];
// Like Safari: cancel() fires `end` on the utterance that was playing.
const synth = {
  speak: vi.fn((u: FakeUtterance) => { spoken.push(u); }),
  cancel: vi.fn(() => { const last = spoken[spoken.length - 1]; last?.onend?.(); }),
};

const song = { lines: ['שורה ראשונה', 'שורה שנייה', 'שורה שלישית'] } as unknown as SongData;

describe('kids-songs lyrics player', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    spoken.length = 0;
    vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('leaving the song does not keep singing the next lines', () => {
    const onFinish = vi.fn();
    const { unmount } = renderHook(() => useLyricsPlayer({ song, onFinish }));
    const countAfterStart = spoken.length;

    unmount(); // cancel() → Safari-style `end` on the line that was playing
    act(() => { vi.advanceTimersByTime(5000); });

    expect(spoken.length).toBe(countAfterStart);
    expect(onFinish).not.toHaveBeenCalled();
  });

  it('a finished line moves on to the next one', () => {
    const { result } = renderHook(() => useLyricsPlayer({ song, onFinish: vi.fn() }));
    act(() => { spoken[spoken.length - 1]!.onend?.(); });
    act(() => { vi.advanceTimersByTime(1000); });
    expect(result.current.lineIdx).toBe(1);
  });
});
