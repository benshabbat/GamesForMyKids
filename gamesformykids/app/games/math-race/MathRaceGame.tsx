'use client';
import { useEffect } from 'react';
import { useMathRaceGame } from './useMathRaceGame';
import { useMathRaceStore } from './mathRaceStore';
import MathRaceMenuScreen from './components/MathRaceMenuScreen';
import MathRaceResultScreen from './components/MathRaceResultScreen';
import MathRacePlayScreen from './components/MathRacePlayScreen';

export default function MathRaceGame() {
  const { phase } = useMathRaceGame();

  // The countdown interval lives at module level — stop it (and reset to the menu) when the
  // player leaves, or the race keeps running in the background and the next visit opens on
  // the result screen of a game nobody finished.
  useEffect(() => () => useMathRaceStore.getState().abandonGame(), []);

  if (phase === 'menu') return <MathRaceMenuScreen />;
  if (phase === 'dead') return <MathRaceResultScreen />;
  return <MathRacePlayScreen />;
}
