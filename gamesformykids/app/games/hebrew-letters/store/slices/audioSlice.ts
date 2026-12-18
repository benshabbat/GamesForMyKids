import type { StateCreator } from 'zustand';
import type { HebrewLettersStore } from '../types';
import { makeToggle, makeSetter } from '@/lib/stores/utils/sliceUtils';
import { speak } from '@/lib/utils/speech/enhancedSpeechUtils';
import {
  ENCOURAGEMENT_MESSAGES,
  STEP_MESSAGES,
} from '../../constants/hebrewLettersConstants';

// Spoken (pointed) versions of the plain on-screen messages; index-aligned / key-aligned with the constants.
const ENCOURAGEMENT_SPEECH = [
  'כָּל הַכָּבוֹד! 🌟', 'מְעֻלֶּה! 👏', 'אֵיזֶה יֹפִי! 🎉', 'פַנְטַסְטִי! ✨',
  'מַדְהִים! 🚀', 'יֵשׁ לְךָ אֶת זֶה! 💪', 'מֻשְׁלָם! 🎯', 'בְּרָבוֹ! 👑',
] as const;

const STEP_SPEECH: Record<number, string> = {
  0: 'הִתְבּוֹנְנוּ בָּאוֹת הַיָּפָה! 👀',
  1: 'עַכְשָׁיו בּוֹאוּ נַעֲקֹב אַחֲרֶיהָ! ✏️',
  2: 'זְמַן לִכְתֹּב בְּעַצְמֵנוּ! 🎨',
};

export type AudioSlice = {
  isAudioEnabled: boolean;
  setIsAudioEnabled: (enabled: boolean) => void;
  toggleAudio: () => void;
  speakText: (text: string, settings?: { rate?: number; pitch?: number; volume?: number; lang?: string }) => void;
  playLetterSound: (letter?: string) => void;
  playEncouragementSound: () => void;
  playStepCompletionSound: () => void;
};

export const createAudioSlice: StateCreator<HebrewLettersStore, [['zustand/devtools', never]], [], AudioSlice> = (set, get) => ({
  isAudioEnabled: true,

  setIsAudioEnabled: makeSetter(set, 'isAudioEnabled'),

  toggleAudio: makeToggle(set, 'isAudioEnabled'),

  speakText: (text, settings) => {
    const { isAudioEnabled } = get();
    if (!isAudioEnabled) return;
    speak(text, { ...settings, interrupt: true });
  },

  playLetterSound: (letter) => {
    const { isAudioEnabled, currentLetter, speakText } = get();
    if (!isAudioEnabled) return;
    // Say the letter's name once, pointed — a bare letter character is read unpredictably.
    const name = currentLetter && (!letter || letter === currentLetter.letter)
      ? currentLetter.pronunciationNikud
      : letter ?? '';
    speakText(`הָאוֹת ${name}`);
  },

  playEncouragementSound: () => {
    const { isAudioEnabled, speakText } = get();
    if (!isAudioEnabled) return;
    // Say the line that is on screen (showEncouragement ran just before); random only as a fallback.
    const shown = (ENCOURAGEMENT_MESSAGES as readonly string[]).indexOf(get().encouragementState.currentMessage);
    const idx = shown >= 0 ? shown : Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES.length);
    speakText(ENCOURAGEMENT_SPEECH[idx] ?? ENCOURAGEMENT_MESSAGES[idx] ?? '');
  },

  playStepCompletionSound: () => {
    const { isAudioEnabled, practiceState, speakText } = get();
    if (!isAudioEnabled) return;
    const msg = STEP_SPEECH[practiceState.currentStep] ?? STEP_MESSAGES[practiceState.currentStep as keyof typeof STEP_MESSAGES];
    if (msg) speakText(msg);
  },
});
