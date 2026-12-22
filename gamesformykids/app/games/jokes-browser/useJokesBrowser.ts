'use client';
import { useEffect, useState } from 'react';
import { JOKES, type JokeCategory, type Joke } from '@/lib/constants/jokes';
import { speakHebrew, cancelSpeech } from '@/lib/utils/speech/enhancedSpeechUtils';

type JokesPhase = 'menu' | 'browse';

export function useJokesBrowser() {
  const [phase, setPhase] = useState<JokesPhase>('menu');
  const [category, setCategory] = useState<JokeCategory>('animals');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  // A joke being read must not carry on over the next page after the child leaves.
  useEffect(() => () => cancelSpeech(), []);

  const categoryJokes = JOKES.filter(j => j.category === category);
  const current: Joke | undefined = categoryJokes[currentIndex];

  const selectCategory = (cat: JokeCategory) => {
    setCategory(cat);
    setCurrentIndex(0);
    setRevealed(false);
    setPhase('browse');
    const firstJoke = JOKES.find(j => j.category === cat);
    if (firstJoke) void speakHebrew(firstJoke.setup, { interrupt: true });
  };

  const revealPunchline = () => {
    setRevealed(true);
    if (current) void speakHebrew(current.punchline, { interrupt: true });
  };

  const nextJoke = () => {
    const next = (currentIndex + 1) % categoryJokes.length;
    setCurrentIndex(next);
    setRevealed(false);
    const nextJokeItem = categoryJokes[next];
    if (nextJokeItem) void speakHebrew(nextJokeItem.setup, { interrupt: true });
  };

  const prevJoke = () => {
    const prev = (currentIndex - 1 + categoryJokes.length) % categoryJokes.length;
    setCurrentIndex(prev);
    setRevealed(false);
    const prevJokeItem = categoryJokes[prev];
    if (prevJokeItem) void speakHebrew(prevJokeItem.setup, { interrupt: true });
  };

  const readSetup = () => {
    if (current) void speakHebrew(current.setup, { interrupt: true });
  };

  const backToMenu = () => {
    cancelSpeech();
    setPhase('menu');
    setRevealed(false);
  };

  return {
    phase, category, current, currentIndex, revealed,
    totalInCategory: categoryJokes.length,
    selectCategory, revealPunchline, nextJoke, prevJoke, readSetup, backToMenu,
  };
}
