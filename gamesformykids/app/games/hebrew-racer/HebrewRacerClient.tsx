'use client';
import { useHebrewRacerStore } from './hebrewRacerStore';
import HebrewRacerScreen from './components/HebrewRacerScreen';
import HebrewRacerMenu from './components/HebrewRacerMenu';
import HebrewRacerResult from './components/HebrewRacerResult';

export default function HebrewRacerClient() {
  const { phase, score, checkpoint, won, startGame, reset } = useHebrewRacerStore();

  if (phase === 'idle')   return <HebrewRacerMenu onStart={startGame} />;
  if (phase === 'result') return <HebrewRacerResult score={score} checkpoint={checkpoint} won={won} onRestart={reset} />;
  return <HebrewRacerScreen />;
}
