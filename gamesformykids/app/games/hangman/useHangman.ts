'use client';
import { createPhaseGameHook } from '@/hooks/shared/progress/createPhaseGameHook';
import { useHangmanStore, MAX_WRONG, maskWord, wordHasLetter } from './hangmanStore';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';
import { hebrewLetterName } from '@/lib/constants/hebrewAlphabet';

// Each finished word (won or lost) saves the running score of the session.
const useBase = createPhaseGameHook(
  useHangmanStore,
  'hangman',
  (s) => ({ score: s.score, level: 1 }),
  ['won', 'lost'],
);

export function useHangman() {
  const state = useBase();

  const handleGuess = (letter: string) => {
    const { entry, guessed } = useHangmanStore.getState();
    if (guessed.has(letter)) return;
    state.guessLetter(letter);
    // Say the letter's pointed name: a bare glyph is mispronounced by TTS.
    if (wordHasLetter(entry.word, letter)) speakHebrew(hebrewLetterName(letter), { interrupt: true });
  };

  return {
    ...state,
    wordDisplay: maskWord(state.entry.word, state.guessed),
    isGuessCorrect: (letter: string) => wordHasLetter(state.entry.word, letter),
    handleGuess,
    maxWrong: MAX_WRONG,
  };
}
