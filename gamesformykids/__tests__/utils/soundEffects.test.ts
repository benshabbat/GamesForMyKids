// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// A minimal Web Audio stand-in that counts the oscillators started on it.
function installFakeAudioContext() {
  const started: number[] = [];
  const contexts: FakeContext[] = [];
  const param = () => ({ value: 0, setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() });
  class FakeContext {
    state: AudioContextState = 'running';
    currentTime = 0;
    destination = {};
    constructor() { contexts.push(this); }
    resume = vi.fn(async () => { this.state = 'running'; });
    createGain() { return { gain: param(), connect: vi.fn(), disconnect: vi.fn() }; }
    createOscillator() {
      return {
        type: 'sine', frequency: param(), connect: vi.fn(), onended: null,
        start: vi.fn(() => started.push(1)), stop: vi.fn(),
      };
    }
  }
  vi.stubGlobal('AudioContext', FakeContext);
  return { started, contexts };
}

async function load() {
  vi.resetModules();
  const tones = await import('@/lib/utils/audio/playTone');
  const themes = await import('@/lib/utils/game/soundThemes');
  const effects = await import('@/lib/utils/game/audioUtils');
  const mute = await import('@/lib/audio/soundMute');
  return { ...tones, ...themes, ...effects, mute };
}

describe('sound effects', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  it('plays every effect on one shared audio context', async () => {
    const { started, contexts } = installFakeAudioContext();
    const { playTone, playThemedSound, playSuccessSound } = await load();
    playTone(440);
    playThemedSound('wrong', 'space');
    playSuccessSound(null);
    expect(contexts).toHaveLength(1);
    expect(started.length).toBeGreaterThanOrEqual(3);
  });

  it('stays silent while sound is off, including the saved choice before any toggle mounts', async () => {
    const { started, contexts } = installFakeAudioContext();
    localStorage.setItem('sound_muted', 'true');
    const { playTone, playThemedSound, playMemorySuccessSound } = await load();
    playTone(440);
    playThemedSound('levelUp');
    playMemorySuccessSound(null);
    expect(started).toHaveLength(0);
    expect(contexts).toHaveLength(0);
  });

  it('plays again once sound is turned back on', async () => {
    const { started } = installFakeAudioContext();
    const { playTone, mute } = await load();
    mute.setSoundMuted(true);
    playTone(440);
    expect(started).toHaveLength(0);
    mute.setSoundMuted(false);
    playTone(440);
    expect(started).toHaveLength(1);
  });
});
