// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

type FakeVoice = { name: string; lang: string };

// Fresh module state (speaking flag, mute flag, chosen voice) for every test.
async function setup(voices: FakeVoice[] = []) {
  vi.resetModules();
  localStorage.clear();
  const spoken: Array<{ text: string; rate: number; voice: FakeVoice | null; onend: (() => void) | null }> = [];
  const synth = {
    speaking: false,
    cancel: vi.fn(),
    speak: vi.fn((u: (typeof spoken)[number]) => { spoken.push(u); }),
    getVoices: vi.fn(() => voices),
    addEventListener: vi.fn(),
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true, writable: true });
  class FakeUtterance {
    lang = ''; rate = 1; pitch = 1; volume = 1; voice: FakeVoice | null = null;
    onend: (() => void) | null = null; onerror: (() => void) | null = null;
    constructor(public text: string) {}
  }
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance);
  const speaker = await import('@/lib/utils/speech/speaker');
  const voice = await import('@/lib/utils/speech/voiceSelector');
  const slow = await import('@/lib/audio/slowSpeechMode');
  return { synth, spoken, ...speaker, voice, slow };
}

describe('toSpeakableText', () => {
  it('drops emoji so the engine does not read their names', async () => {
    const { toSpeakableText } = await setup();
    expect(toSpeakableText('✅ כָּל הַכָּבוֹד! 🐶 כֶּלֶב')).toBe('כָּל הַכָּבוֹד! כֶּלֶב');
    expect(toSpeakableText('👍🏽 יֹפִי')).toBe('יֹפִי');
    expect(toSpeakableText('3️⃣')).toBe('3');
    expect(toSpeakableText('🎉🎉')).toBe('');
  });

  it('says the signs of an exercise', async () => {
    const { toSpeakableText } = await setup();
    expect(toSpeakableText('כמה זה 5 + 3?')).toBe('כמה זה 5 ועוד 3?');
    expect(toSpeakableText('כמה זה 10 - 4?')).toBe('כמה זה 10 פחות 4?');
    expect(toSpeakableText('2 × 5 = 10')).toBe('2 כפול 5 שווה 10');
    expect(toSpeakableText('כמה זה 3 + 3 + 3?')).toBe('כמה זה 3 ועוד 3 ועוד 3?');
    // Not an exercise: an age range and a phone number.
    expect(toSpeakableText('לגיל 3-7')).toBe('לגיל 3-7');
  });

  it('reads dashes and arrows as a pause', async () => {
    const { toSpeakableText } = await setup();
    expect(toSpeakableText('נַסֵּה שׁוּב — לְחַץ עַל חֵיפָה')).toBe('נַסֵּה שׁוּב, לְחַץ עַל חֵיפָה');
  });
});

describe('splitForSpeech', () => {
  it('keeps short text as one utterance', async () => {
    const { splitForSpeech } = await setup();
    expect(splitForSpeech('כָּל הַכָּבוֹד! מְצֻיָּן!')).toEqual(['כָּל הַכָּבוֹד! מְצֻיָּן!']);
  });

  it('cuts long text at sentence ends, so Chrome does not stop it after 15 seconds', async () => {
    const { splitForSpeech } = await setup();
    const sentence = 'הָיָה הָיָה פַּעַם יֶלֶד קָטָן שֶׁאָהַב לְטַיֵּל בַּיַּעַר.';
    const chunks = splitForSpeech(Array(8).fill(sentence).join(' '));
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks.join(' ')).toBe(Array(8).fill(sentence).join(' '));
    for (const chunk of chunks) expect(chunk.replace(/[\u0591-\u05C7]/g, '').length).toBeLessThanOrEqual(120);
  });
});

describe('speak', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it('says nothing for text that is only emoji', async () => {
    const { speak, synth } = await setup();
    expect(await speak('🎉')).toBe(false);
    expect(synth.speak).not.toHaveBeenCalled();
  });

  it('queues a long text as several utterances and resolves after the last one', async () => {
    const { speak, spoken } = await setup();
    const sentence = 'הָיָה הָיָה פַּעַם יֶלֶד קָטָן שֶׁאָהַב לְטַיֵּל בַּיַּעַר.';
    const done = speak(Array(8).fill(sentence).join(' '));
    await vi.advanceTimersByTimeAsync(200);
    expect(spoken.length).toBeGreaterThan(1);

    let resolved = false;
    void done.then(() => { resolved = true; });
    spoken[0]!.onend?.();
    await vi.advanceTimersByTimeAsync(0);
    expect(resolved).toBe(false);

    spoken.at(-1)!.onend?.();
    expect(await done).toBe(true);
  });

  it('cancelSpeech stops a line that has not started yet (mute, leaving a game)', async () => {
    const { speak, cancelSpeech, spoken } = await setup();
    const done = speak('כָּל הַכָּבוֹד');
    cancelSpeech(); // still inside the short start-up wait
    await vi.advanceTimersByTimeAsync(300);
    expect(spoken).toHaveLength(0);
    expect(await done).toBe(false);
  });

  it('does not start a line when sound is muted during its start-up wait', async () => {
    const { speak, spoken, voice } = await setup();
    const { setSoundMuted } = await import('@/lib/audio/soundMute');
    const done = speak('כָּל הַכָּבוֹד');
    setSoundMuted(true);
    await vi.advanceTimersByTimeAsync(300);
    expect(spoken).toHaveLength(0);
    expect(await done).toBe(false);
    expect(voice.isSpeaking).toBe(false);
  });

  it('slows speakHebrew down too when slow mode is on', async () => {
    const { speakHebrew, spoken, slow } = await setup();
    void speakHebrew('אַרְיֵה');
    await vi.advanceTimersByTimeAsync(200);
    const normalRate = spoken[0]!.rate;
    spoken[0]!.onend?.();

    slow.setSlowModeActive(true);
    void speakHebrew('אַרְיֵה');
    await vi.advanceTimersByTimeAsync(200);
    expect(spoken[1]!.rate).toBeLessThan(normalRate);
  });
});

describe('getHebrewVoice', () => {
  it('prefers a natural Hebrew voice and ignores other languages', async () => {
    const { voice } = await setup([
      { name: 'Google US English', lang: 'en-US' },
      { name: 'Microsoft Asaf - Hebrew (Israel)', lang: 'he-IL' },
      { name: 'Microsoft Hila Online (Natural) - Hebrew (Israel)', lang: 'he-IL' },
    ]);
    expect(voice.getHebrewVoice()?.name).toBe('Microsoft Hila Online (Natural) - Hebrew (Israel)');
  });

  it('finds an old-style "iw" voice and returns nothing when no Hebrew voice exists', async () => {
    const withIw = await setup([{ name: 'Carmit', lang: 'iw_IL' }]);
    expect(withIw.voice.getHebrewVoice()?.name).toBe('Carmit');
    const without = await setup([{ name: 'Samantha', lang: 'en-US' }]);
    expect(without.voice.getHebrewVoice()).toBeUndefined();
  });
});
