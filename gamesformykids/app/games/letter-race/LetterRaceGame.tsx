'use client';
import { useEffect } from 'react';
import { useLetterRaceGame } from './useLetterRaceGame';
import { useLetterRaceStore } from './letterRaceStore';
import LetterRaceMenuScreen from './components/LetterRaceMenuScreen';
import LetterRaceResultScreen from './components/LetterRaceResultScreen';
import LetterRacePlayScreen from './components/LetterRacePlayScreen';

export default function LetterRaceGame() {
  const { phase } = useLetterRaceGame();

  // The countdown lives at module level — stop it (and reset to the menu) when the player
  // leaves, or it runs out in the background and the next visit opens on a stale result.
  useEffect(() => () => useLetterRaceStore.getState().abandonGame(), []);

  if (phase === 'menu') return <LetterRaceMenuScreen />;
  if (phase === 'dead') return <LetterRaceResultScreen />;
  return <LetterRacePlayScreen />;
}
