'use client';
import { useEffect, useState } from 'react';
import { useHebrewRacerStore } from './hebrewRacerStore';
import { TOTAL_CHECKPOINTS, speakableQuestion } from './hebrewRacerData';
import { speakHebrew, cancelSpeech } from '@/lib/utils/speech/speaker';
import { useSpeakQueuedText } from '@/hooks/shared/audio/useSpeakQueuedText';
import { getRandomItem } from '@/lib/utils';

const OBSTACLES = ['🪨', '🌵', '🏔️', '🚧', '🌊'];

/** Racing time before the next obstacle's question pops up. */
const QUESTION_DELAY_MS = 2000;
/** Length of the jump / crash animation before racing resumes. */
const FEEDBACK_ANIMATION_MS = 1500;

/**
 * Drives the racing phases of Hebrew Racer: schedules the next question,
 * resumes racing after the jump/crash animation, and speaks whatever the store
 * queues. The screen only renders what this returns.
 */
export function useHebrewRacerGame() {
  const {
    phase, lives, checkpoint, score,
    currentQuestion, choices, speakText,
    triggerQuestion, answerQuestion, resumeRacing, clearSpeakText,
  } = useHebrewRacerStore();

  const [obstacleEmoji] = useState(() => getRandomItem(OBSTACLES));

  useEffect(() => {
    if (phase !== 'racing') return;
    const t = setTimeout(triggerQuestion, QUESTION_DELAY_MS);
    return () => clearTimeout(t);
  }, [phase, checkpoint, triggerQuestion]);

  useEffect(() => {
    if (phase !== 'jumping' && phase !== 'crashing') return;
    const t = setTimeout(resumeRacing, FEEDBACK_ANIMATION_MS);
    return () => clearTimeout(t);
  }, [phase, resumeRacing]);

  useSpeakQueuedText(speakText, clearSpeakText);

  useEffect(() => () => cancelSpeech(), []);

  const replayQuestion = () => {
    if (currentQuestion) void speakHebrew(speakableQuestion(currentQuestion.question), { interrupt: true });
  };

  return {
    phase,
    lives,
    checkpoint,
    score,
    currentQuestion,
    choices,
    obstacleEmoji,
    progressPct: Math.round((checkpoint / TOTAL_CHECKPOINTS) * 100),
    answerQuestion,
    replayQuestion,
  };
}
