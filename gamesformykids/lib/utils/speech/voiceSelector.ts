/**
 * Speech availability, the shared "speaking now" flag, and which Hebrew voice to use.
 */

export interface SpeechOptions {
  /** Stop whatever is being read and speak this text instead (default: drop it if already speaking). */
  interrupt?: boolean;
}

export let isSpeaking = false;
export let speechEnabled = false;

/** Used by speaker.ts to update isSpeaking. */
export function setIsSpeaking(value: boolean): void {
  isSpeaking = value;
}

/** undefined = no Hebrew voice installed; null = not chosen yet (or the voice list changed). */
let hebrewVoice: SpeechSynthesisVoice | undefined | null = null;

export function initializeSpeech(): void {
  if (speechEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  speechEnabled = true;

  // Chrome fills the voice list in asynchronously; pick again whenever it changes.
  const synth = window.speechSynthesis;
  const forget = () => { hebrewVoice = null; };
  if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', forget);
  else synth.onvoiceschanged = forget;
  synth.getVoices();
}

if (typeof window !== 'undefined') {
  initializeSpeech();
}

function isHebrewVoice(voice: SpeechSynthesisVoice): boolean {
  return /^(he|iw)([-_]|$)/i.test(voice.lang) || /hebrew|עברית/i.test(voice.name);
}

/**
 * Higher is better. Neural/online voices (Edge "Hila Online (Natural)", Apple
 * "Enhanced") sound far more natural than the old local ones; a female voice
 * is preferred for young children, as before.
 */
function voiceScore(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  let score = 0;
  if (/natural|neural|enhanced|premium/.test(name)) score += 4;
  else if (/online|google/.test(name)) score += 2;
  if (/hila|carmit|dana|female|woman/.test(name)) score += 1;
  return score;
}

/** The best installed Hebrew voice, chosen once per voice list. */
export function getHebrewVoice(): SpeechSynthesisVoice | undefined {
  if (!speechEnabled) return undefined;
  if (hebrewVoice !== null) return hebrewVoice;

  const voices = window.speechSynthesis.getVoices();
  // An empty list usually means "not loaded yet": don't remember "no voice".
  if (voices.length === 0) return undefined;

  hebrewVoice = voices
    .filter(isHebrewVoice)
    .sort((a, b) => voiceScore(b) - voiceScore(a))[0];
  return hebrewVoice;
}
