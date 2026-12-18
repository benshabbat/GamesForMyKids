'use client';
import { useEffect } from 'react';
import { useWordClickerStore, WORD_PRONUNCIATIONS } from './wordClickerStore';
import { speakHebrew } from '@/lib/utils/speech/speaker';

const CORRECT_FEEDBACK_MS = 600;
const WRONG_FEEDBACK_MS = 500;

/**
 * Side effects of the word-clicker round: says the word once it is built, and
 * clears the per-letter feedback banners after a beat (word-complete feedback
 * stays until the next word).
 */
export function useWordClickerFeedback() {
  const { words, wordIndex, feedback, wordComplete, clearFeedback, clearShaking } = useWordClickerStore();
  const word = words[wordIndex] ?? '';

  // currentLetterIndex stays on the last letter when the word completes, so
  // completion is read from wordComplete instead.
  useEffect(() => {
    if (wordComplete && word) {
      void speakHebrew(WORD_PRONUNCIATIONS[word] ?? word, { interrupt: true });
    }
  }, [wordComplete, word]);

  useEffect(() => {
    if (feedback !== 'correct' || wordComplete) return;
    const id = setTimeout(clearFeedback, CORRECT_FEEDBACK_MS);
    return () => clearTimeout(id);
  }, [feedback, wordComplete, clearFeedback]);

  useEffect(() => {
    if (feedback !== 'wrong') return;
    const id = setTimeout(clearShaking, WRONG_FEEDBACK_MS);
    return () => clearTimeout(id);
  }, [feedback, clearShaking]);
}
