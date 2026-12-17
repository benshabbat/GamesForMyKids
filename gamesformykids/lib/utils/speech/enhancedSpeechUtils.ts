// Barrel — re-exports all speech utilities.
// Import from here or from '@/lib/utils/speech' (index.ts).

export { setUserMuted } from "./voiceSelector";
export { speak, speakHebrew, testSpeech, cancelSpeech, isSpeechEnabled, initSpeechAndAudio } from "./speaker";