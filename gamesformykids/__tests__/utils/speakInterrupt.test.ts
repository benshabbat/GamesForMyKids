// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Fresh module state (speaking flag, mute flag, sequence) for every test.
async function setup() {
  vi.resetModules();
  localStorage.clear();
  const spoken: SpeechSynthesisUtterance[] = [];
  const synth = {
    speaking: false,
    cancel: vi.fn(),
    speak: vi.fn((u: SpeechSynthesisUtterance) => { spoken.push(u); }),
    getVoices: vi.fn(() => []),
    onvoiceschanged: null,
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true, writable: true });
  class FakeUtterance {
    lang = ''; rate = 1; pitch = 1; volume = 1; voice = null;
    onend: (() => void) | null = null; onerror: (() => void) | null = null; onstart: (() => void) | null = null;
    constructor(public text: string) {}
  }
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
  const mod = await import('@/lib/utils/speech/speaker');
  const voice = await import('@/lib/utils/speech/voiceSelector');
  const mute = await import('@/lib/audio/soundMute');
  return { synth, spoken, ...mod, voice, mute };
}

describe('speak({ interrupt })', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it('drops a second utterance by default while the first is being read', async () => {
    const { speakHebrew, spoken } = await setup();
    const first = speakHebrew('one');
    await vi.advanceTimersByTimeAsync(200);
    expect(spoken.map((u) => (u as unknown as { text: string }).text)).toEqual(['one']);

    expect(await speakHebrew('two')).toBe(false);
    expect(spoken).toHaveLength(1);

    (spoken[0]!.onend as () => void)();
    expect(await first).toBe(true);
  });

  it('interrupt cancels the current utterance and speaks the new text', async () => {
    const { speakHebrew, spoken, synth } = await setup();
    void speakHebrew('one');
    await vi.advanceTimersByTimeAsync(200);
    synth.cancel.mockClear();

    const second = speakHebrew('two', { interrupt: true });
    expect(synth.cancel).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(200);
    expect(spoken.map((u) => (u as unknown as { text: string }).text)).toEqual(['one', 'two']);

    (spoken[1]!.onend as () => void)();
    expect(await second).toBe(true);
  });

  it('a late end event from the interrupted utterance does not clear the speaking flag of the new one', async () => {
    const { speakHebrew, spoken, voice } = await setup();
    void speakHebrew('one');
    await vi.advanceTimersByTimeAsync(200);
    void speakHebrew('two', { interrupt: true });
    await vi.advanceTimersByTimeAsync(200);

    (spoken[0]!.onerror as () => void)(); // browsers fire this for the cancelled utterance
    expect(voice.isSpeaking).toBe(true);
    (spoken[1]!.onend as () => void)();
    expect(voice.isSpeaking).toBe(false);
  });

  it('the delayed second cancel of cancelSpeech does not kill a speak started right after it', async () => {
    const { speakHebrew, cancelSpeech, spoken, synth } = await setup();
    cancelSpeech();
    synth.cancel.mockClear();

    void speakHebrew('after', { interrupt: true });
    await vi.advanceTimersByTimeAsync(200);
    synth.speaking = true; // the new utterance is being read when the 100ms re-check fires
    await vi.advanceTimersByTimeAsync(500);

    expect(spoken).toHaveLength(1);
    // only the speak() own cancel, no extra one from the stale timer
    expect(synth.cancel).toHaveBeenCalledTimes(1);
  });

  it('cancelSpeech alone still re-cancels when nothing new started', async () => {
    const { cancelSpeech, synth } = await setup();
    synth.speaking = true;
    cancelSpeech();
    await vi.advanceTimersByTimeAsync(200);
    expect(synth.cancel).toHaveBeenCalledTimes(2);
  });

  it('stays silent and does not cancel anything when muted', async () => {
    const { speakHebrew, spoken, synth, mute } = await setup();
    mute.setSoundMuted(true);
    expect(await speakHebrew('quiet', { interrupt: true })).toBe(false);
    await vi.advanceTimersByTimeAsync(500);
    expect(spoken).toHaveLength(0);
    expect(synth.cancel).not.toHaveBeenCalled();
  });
});
