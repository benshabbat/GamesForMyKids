'use client';

import { useEffect } from 'react';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { cancelSpeech, speakHebrew } from '@/lib/utils/speech/speaker';

/** Lets the question appear before it is read. */
const SPEAK_DELAY_MS = 300;

/**
 * Reads each new quiz question aloud and stops when the question screen goes away.
 * Returns the function behind the "hear it again" button; no text means a silent question.
 */
export function useReadQuestion(speakText: string | undefined): () => void {
  const index = useQuizGameStore(s => s.index);

  // Read each new question once; `index` covers two questions with the same text.
  useEffect(() => {
    if (!speakText) return;
    const id = setTimeout(() => { void speakHebrew(speakText, { interrupt: true }); }, SPEAK_DELAY_MS);
    return () => clearTimeout(id);
  }, [speakText, index]);

  // Stop reading when the question screen goes away (result screen, leaving the game).
  const speaks = Boolean(speakText);
  useEffect(() => {
    if (!speaks) return;
    return () => cancelSpeech();
  }, [speaks]);

  return () => { if (speakText) void speakHebrew(speakText, { interrupt: true }); };
}
