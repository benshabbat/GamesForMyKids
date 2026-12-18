'use client';
import { useEffect } from 'react';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';
import { phonicsSpeech, type PhonicsQuestion } from '@/lib/quiz/data/phonics';

export function usePhonicsInteraction(current: PhonicsQuestion) {
  const text = phonicsSpeech(current);
  const speak = () => {
    speakHebrew(text).catch(() => {});
  };

  // Auto-play on each new question so pre-readers don't need to tap first
  useEffect(() => {
    speakHebrew(text).catch(() => {});
  }, [text]);

  return { speak };
}
