// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';

const cancelSpeech = vi.fn();
const stopSoundFile = vi.fn();
vi.mock('@/lib/utils/speech/speaker', () => ({ cancelSpeech: () => cancelSpeech() }));
vi.mock('@/lib/utils/audio/playSoundFile', () => ({ stopSoundFile: () => stopSoundFile() }));

import StopAudioOnLeave from '@/components/game/StopAudioOnLeave';

afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe('StopAudioOnLeave', () => {
  it('stays quiet while the game is open', () => {
    render(<StopAudioOnLeave gameType="jokes-browser" />);
    expect(cancelSpeech).not.toHaveBeenCalled();
  });

  it('stops speech and recorded sounds when the game page closes', () => {
    const { unmount } = render(<StopAudioOnLeave gameType="jokes-browser" />);
    unmount();
    expect(cancelSpeech).toHaveBeenCalledTimes(1);
    expect(stopSoundFile).toHaveBeenCalledTimes(1);
  });

  it('stops them when moving straight on to another game', () => {
    const { rerender } = render(<StopAudioOnLeave gameType="jokes-browser" />);
    rerender(<StopAudioOnLeave gameType="riddles" />);
    expect(cancelSpeech).toHaveBeenCalledTimes(1);
  });
});
