// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// A Web Audio stand-in: records each buffer source started, ends them on demand.
function installFakeAudio() {
  const sources: { rate: number; at: number; stopAt: number | undefined; stopped: boolean; end: () => void }[] = [];
  const param = () => ({ value: 1, setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() });
  class FakeContext {
    state: AudioContextState = 'running';
    currentTime = 0;
    destination = {};
    resume = vi.fn(async () => {});
    createGain() { return { gain: param(), connect: vi.fn(), disconnect: vi.fn() }; }
    decodeAudioData = vi.fn(async () => ({ duration: 1 }));
    createBufferSource() {
      const record = { rate: 1, at: 0, stopAt: undefined as number | undefined, stopped: false, end: () => {} };
      const source = {
        buffer: null as unknown,
        playbackRate: { set value(v: number) { record.rate = v; }, get value() { return record.rate; } },
        onended: null as null | (() => void),
        connect: vi.fn(),
        start: vi.fn((at: number) => { record.at = at; sources.push(record); }),
        stop: vi.fn((at?: number) => {
          if (at === undefined) { record.stopped = true; source.onended?.(); } else record.stopAt = at;
        }),
      };
      record.end = () => source.onended?.();
      return source;
    }
  }
  vi.stubGlobal('AudioContext', FakeContext);
  const fetchMock = vi.fn(async () => ({ ok: true, arrayBuffer: async () => new ArrayBuffer(8) }));
  vi.stubGlobal('fetch', fetchMock);
  return { sources, fetchMock };
}

async function load() {
  vi.resetModules();
  const player = await import('@/lib/utils/audio/playSoundFile');
  const mute = await import('@/lib/audio/soundMute');
  return { ...player, mute };
}

describe('playSoundFile', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.unstubAllGlobals());

  it('plays the file from /sounds once per hit, and resolves when every hit has ended', async () => {
    const { sources, fetchMock } = installFakeAudio();
    const { playSoundFile } = await load();
    const done = playSoundFile({ file: 'dog-bark', rates: [1, 1], gap: 0.5 });
    await vi.waitFor(() => expect(sources).toHaveLength(2));
    expect(fetchMock).toHaveBeenCalledWith('/sounds/dog-bark.mp3');
    expect(sources[1]!.at - sources[0]!.at).toBeCloseTo(0.5);
    sources.forEach((s) => s.end());
    await expect(done).resolves.toBe(true);
  });

  it('loads each file once', async () => {
    const { sources, fetchMock } = installFakeAudio();
    const { playSoundFile } = await load();
    void playSoundFile('cat-meow');
    await vi.waitFor(() => expect(sources).toHaveLength(1));
    void playSoundFile('cat-meow');
    await vi.waitFor(() => expect(sources).toHaveLength(2));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('cuts off the clip before it, so taps never pile up', async () => {
    const { sources } = installFakeAudio();
    const { playSoundFile } = await load();
    const first = playSoundFile('cow-moo');
    await vi.waitFor(() => expect(sources).toHaveLength(1));
    void playSoundFile('cat-meow');
    await vi.waitFor(() => expect(sources).toHaveLength(2));
    expect(sources[0]!.stopped).toBe(true);
    await expect(first).resolves.toBe(true);
  });

  it('stops long clips after 4 seconds', async () => {
    const { sources } = installFakeAudio();
    const { playSoundFile } = await load();
    void playSoundFile({ file: 'clock-mechanical', rates: [1, 1, 1, 1, 1, 1], gap: 1 });
    await vi.waitFor(() => expect(sources).toHaveLength(6));
    expect(sources[0]!.stopAt! - sources[0]!.at).toBeLessThanOrEqual(4.0001);
  });

  it('stays silent when sound is off', async () => {
    const { sources, fetchMock } = installFakeAudio();
    const { playSoundFile, mute } = await load();
    mute.useSoundMuteStore.setState({ muted: true, hydrated: true });
    await expect(playSoundFile('dog-bark')).resolves.toBe(false);
    expect(sources).toHaveLength(0);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('resolves false when the file cannot be loaded, and tries again next time', async () => {
    const { fetchMock } = installFakeAudio();
    fetchMock.mockResolvedValueOnce({ ok: false, status: 404 } as never);
    const { playSoundFile } = await load();
    await expect(playSoundFile('missing')).resolves.toBe(false);
    void playSoundFile('missing');
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
  });
});
