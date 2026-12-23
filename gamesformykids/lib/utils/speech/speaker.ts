import { AUDIO_CONSTANTS } from "../../constants/core";
import { isSlowModeActive } from "../../audio/slowSpeechMode";
import { isSoundMuted } from "../../audio/soundMute";
import { getAudioContext } from "../audio/audioContext";
import {
  type SpeechOptions,
  isSpeaking,
  speechEnabled,
  setIsSpeaking,
  getHebrewVoice,
  initializeSpeech,
} from "./voiceSelector";

const { SPEECH } = AUDIO_CONSTANTS;

// Incremented every time a speak() actually starts. Delayed cancels / timeouts / end events
// compare against it so they never touch an utterance that started after them.
let speakSeq = 0;

// Emoji, flags, skin tones and their joiners: TTS engines read these out by name
// ("check mark button"), which is noise to a child.
const PICTOGRAPHS = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u{FE0F}\u{200D}\u{20E3}]/gu;
// Dashes, arrows and bullets used as separators in display text: read as a pause.
const SEPARATORS = /\s*[—–→←•|]\s*/g;
const NIKUD = /[\u0591-\u05C7]/g;
// The signs of an exercise ("10 - 4", "2 × 5"). Voices skip the minus and guess at the others.
const MATH_WORDS: ReadonlyArray<readonly [RegExp, string]> = [
  [/(\d)\s*\+\s*(?=\d)/g, "$1 ועוד "],
  [/(\d)\s+[-−–]\s+(?=\d)/g, "$1 פחות "],
  [/(\d)\s*×\s*(?=\d)/g, "$1 כפול "],
  [/(\d)\s*÷\s*(?=\d)/g, "$1 לחלק ל-"],
  [/(\d)\s*=\s*/g, "$1 שווה "],
];

/** The text as the engine should hear it: no emoji, separators turned into pauses. */
export function toSpeakableText(text: string): string {
  return MATH_WORDS.reduce((t, [sign, word]) => t.replace(sign, word), text)
    .replace(PICTOGRAPHS, "")
    .replace(SEPARATORS, ", ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.!?:;])/g, "$1")
    .replace(/([,.!?:;])(?:\s*,)+/g, "$1")
    .replace(/^[\s,]+|[\s,]+$/g, "");
}

// Chrome stops a single utterance after about 15 seconds without firing `end`, so long
// text (stories, instructions) is read as a queue of sentence-sized utterances.
const MAX_CHUNK_LETTERS = 120;

const letterCount = (text: string) => text.replace(NIKUD, "").length;

export function splitForSpeech(text: string): string[] {
  const sentences = text.split(/(?<=[.!?:;])\s+/).filter(Boolean);
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    const joined = current ? `${current} ${sentence}` : sentence;
    if (current && letterCount(joined) > MAX_CHUNK_LETTERS) {
      chunks.push(current);
      current = sentence;
    } else {
      current = joined;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const currentRate = () => SPEECH.HEBREW_RATE * (isSlowModeActive() ? SPEECH.SLOW_MODE_FACTOR : 1);

/**
 * An utterance with the site's Hebrew voice, rate (slow mode included), pitch and volume.
 * For callers that drive the engine themselves (e.g. word highlighting in songs).
 */
export function createHebrewUtterance(text: string): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "he-IL";
  utterance.rate = currentRate();
  utterance.pitch = SPEECH.DEFAULT_PITCH;
  utterance.volume = SPEECH.DEFAULT_VOLUME;
  const voice = getHebrewVoice();
  if (voice) utterance.voice = voice;
  return utterance;
}

/**
 * Reads Hebrew text aloud. Resolves true when it was read to the end, false when it was
 * muted, dropped (something else is being read and `interrupt` was not set), cut off by
 * a newer utterance, or failed.
 */
export async function speak(
  text: string,
  options: SpeechOptions = {}
): Promise<boolean> {
  if (!speechEnabled || isSoundMuted() || typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }

  const spoken = toSpeakableText(text);
  if (!spoken) return false;

  if (isSpeaking && !options.interrupt) {
    return false;
  }
  const mySeq = ++speakSeq;

  const rate = currentRate();

  try {
    setIsSpeaking(true);

    // Stop anything still queued. Safari drops an utterance spoken right after cancel(),
    // hence the short waits.
    // cancelSpeech() and newer utterances bump speakSeq; the sound may also have been
    // muted during a wait. Either way this line must not start.
    const stillWanted = (): boolean => {
      if (mySeq !== speakSeq) return false;
      if (isSoundMuted()) { setIsSpeaking(false); return false; }
      return true;
    };

    window.speechSynthesis.cancel();
    await wait(SPEECH.CANCEL_DELAY);
    if (!stillWanted()) return false;

    if (window.speechSynthesis.speaking) {
      await wait(SPEECH.VERIFICATION_DELAY);
      if (!stillWanted()) return false;
    }

    const utterances = splitForSpeech(spoken).map(createHebrewUtterance);

    return await new Promise<boolean>((resolve) => {
      let resolved = false;

      const finish = (success: boolean) => {
        if (resolved) return;
        resolved = true;
        clearTimeout(watchdog);
        // Only the latest utterance owns the shared speaking flag
        if (mySeq === speakSeq) setIsSpeaking(false);
        resolve(success);
      };

      utterances.forEach((utterance, i) => {
        utterance.onerror = () => finish(false);
        if (i === utterances.length - 1) utterance.onend = () => finish(true);
      });

      // Never stay "speaking" forever if the engine swallows the end event:
      // ~150ms a letter at the normal rate, longer when slowed down, at least 8s.
      const timeoutMs = Math.max(8000, letterCount(spoken) * 150 * (SPEECH.HEBREW_RATE / rate));
      const watchdog = setTimeout(() => {
        if (mySeq === speakSeq) window.speechSynthesis.cancel();
        finish(false);
      }, timeoutMs);

      utterances.forEach((utterance) => window.speechSynthesis.speak(utterance));
    });
  } catch (error) {
    console.error("Speech failed with error:", error);
    if (mySeq === speakSeq) setIsSpeaking(false);
    return false;
  }
}

/** Same as speak(): every utterance on the site is Hebrew. Kept for its many call sites. */
export const speakHebrew = speak;

// פונקציה לבדיקת שמע
export async function testSpeech(): Promise<boolean> {
  return speak("בְּדִיקָה");
}

// עצירת דיבור
export function cancelSpeech(): void {
  if (
    speechEnabled &&
    typeof window !== "undefined" &&
    "speechSynthesis" in window
  ) {
    // Also stops a speak() that is still in its short start-up wait (mute, leaving a game).
    const seqAtCancel = ++speakSeq;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);

    // השהייה קצרה כדי לוודא שהביטול הושלם
    setTimeout(() => {
      // Skip if a speak() started after this cancel — it would be killed
      if (seqAtCancel === speakSeq && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    }, 100);
  }
}

// בדיקת זמינות דיבור
export function isSpeechEnabled(): boolean {
  return speechEnabled;
}

/** Turns speech on and hands the shared sound-effect context to the game audio store. */
export function initSpeechAndAudio(
  setSpeechEnabled: (enabled: boolean) => void,
  setAudioContext: (ctx: AudioContext | null) => void
) {
  if (typeof window === "undefined") return;

  initializeSpeech();
  if (speechEnabled) setSpeechEnabled(true);

  setAudioContext(getAudioContext());
}
