'use client';
import { useHebrewRacerStore } from './hebrewRacerStore';
import HebrewRacerScreen from './components/HebrewRacerScreen';
import HebrewRacerMenu from './components/HebrewRacerMenu';
import HebrewRacerResult from './components/HebrewRacerResult';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';

export default function HebrewRacerClient() {
  const { phase, score, checkpoint, won, startGame, reset } = useHebrewRacerStore();

  // racing / question / jumping / crashing are all one run as far as saving is concerned.
  const { saveGameResultRef } = useGameCompletion('hebrew-racer');
  usePhaseGameCompletion(
    phase === 'idle' || phase === 'result' ? phase : 'playing',
    saveGameResultRef,
    () => ({ score, level: 1 }),
    ['result'],
  );

  if (phase === 'idle')   return <HebrewRacerMenu onStart={startGame} />;
  if (phase === 'result') return <HebrewRacerResult score={score} checkpoint={checkpoint} won={won} onRestart={reset} />;
  return <HebrewRacerScreen />;
}
