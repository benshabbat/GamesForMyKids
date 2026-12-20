'use client';
import { useEffect } from 'react';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { percentOf } from '@/lib/utils/arcadeMedal';
import { useTypingRaceStore } from './typingRaceStore';
import { speakHebrew } from '@/lib/utils/speech/speaker';
import { TYPING_WORD_PRONUNCIATIONS } from './typingWordBank';
import { hebrewLetterFromKey } from './hebrewKeyMap';

const LEVEL_NUMBER = { easy: 1, medium: 2, hard: 3 } as const;

/** Saved score: typing accuracy in percent (letters typed right out of all key presses). */
export function typingAccuracy(words: string[], errorCount: number): number {
  const letters = words.reduce((n, w) => n + w.length, 0);
  return percentOf(letters, letters + errorCount);
}

export function useTypingRaceGame() {
  const phase         = useTypingRaceStore(s => s.phase);
  const words         = useTypingRaceStore(s => s.words);
  const currentIndex  = useTypingRaceStore(s => s.currentIndex);
  const typedCount    = useTypingRaceStore(s => s.typedCount);
  const errorCount    = useTypingRaceStore(s => s.errorCount);
  const wordTimes     = useTypingRaceStore(s => s.wordTimes);
  const hasError      = useTypingRaceStore(s => s.hasError);
  const level         = useTypingRaceStore(s => s.level);
  const { startGame, typeKey, clearError, restart, goToMenu } = useTypingRaceStore();

  const currentWord = words[currentIndex] ?? '';

  const { saveGameResultRef } = useGameCompletion('typing-race');
  usePhaseGameCompletion(phase, saveGameResultRef, () => ({
    score: typingAccuracy(words, errorCount),
    level: LEVEL_NUMBER[level],
  }));

  useEffect(() => {
    if (phase === 'playing' && currentWord) {
      speakHebrew(TYPING_WORD_PRONUNCIATIONS[currentWord] ?? currentWord, { interrupt: true });
    }
  }, [phase, currentWord, currentIndex]);

  // A real keyboard types too, not only the on-screen one.
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const letter = hebrewLetterFromKey(e);
      if (!letter) return;
      e.preventDefault();
      typeKey(letter);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, typeKey]);

  useEffect(() => {
    if (!hasError) return;
    const t = setTimeout(clearError, 350);
    return () => clearTimeout(t);
  }, [hasError, clearError]);

  const avgTimeMs = wordTimes.length > 0
    ? wordTimes.reduce((a, b) => a + b, 0) / wordTimes.length
    : 0;

  const medal: 'gold' | 'silver' | 'bronze' = avgTimeMs < 4000 ? 'gold' : avgTimeMs < 8000 ? 'silver' : 'bronze';

  return {
    phase, words, currentIndex, currentWord, typedCount,
    errorCount, wordTimes, hasError, level, avgTimeMs, medal,
    accuracy: typingAccuracy(words, errorCount),
    startGame, typeKey, restart, goToMenu,
  };
}
