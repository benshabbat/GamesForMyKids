// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';

vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => ({ speakHebrew: vi.fn() }));

import { useMelodyMaker } from '@/app/games/melody-maker/useMelodyMaker';
import { useMelodyMakerStore } from '@/app/games/melody-maker/melodyMakerStore';

afterEach(() => {
  vi.useRealTimers();
  act(() => useMelodyMakerStore.setState({ recording: [], isPlayingBack: false, flashingKey: null }));
});

describe('melody-maker: leaving mid-playback', () => {
  it('the recording can be played again on the next visit', () => {
    vi.useFakeTimers();
    act(() => useMelodyMakerStore.setState({ recording: [0, 2, 4] }));
    const first = renderHook(() => useMelodyMaker());
    act(() => first.result.current.playbackRecording());
    expect(useMelodyMakerStore.getState().isPlayingBack).toBe(true);

    first.unmount(); // left the page before the playback ended
    act(() => { vi.advanceTimersByTime(5000); });

    const second = renderHook(() => useMelodyMaker());
    expect(second.result.current.isPlayingBack).toBe(false); // the play button is enabled again
  });

  it('a song preview cut short does not leave a key lit', () => {
    vi.useFakeTimers();
    const first = renderHook(() => useMelodyMaker());
    act(() => first.result.current.previewSong(0));
    act(() => { vi.advanceTimersByTime(700); });
    expect(useMelodyMakerStore.getState().flashingKey).not.toBeNull();

    first.unmount();
    expect(useMelodyMakerStore.getState().flashingKey).toBeNull();
  });
});
