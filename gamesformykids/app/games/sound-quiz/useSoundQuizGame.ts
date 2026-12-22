'use client';
import { useCallback, useEffect, useState } from 'react';
import { useQuizSession } from '@/lib/quiz/useQuizSession';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { SOUND_CLIPS, type SoundCategory, type SoundClip } from './data/soundClips';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';
import { playSoundFile, preloadSoundFiles, stopSoundFile } from '@/lib/utils/audio/playSoundFile';
import { shuffle } from '@/lib/utils';
import { useTimeout } from '@/hooks/shared/useTimeout';

const ROUNDS = 15;
const ADVANCE_DELAY_MS = 1800;

export interface SoundRound {
  clip: SoundClip;
  choices: SoundClip[];
}

function poolFor(cat: SoundCategory | 'all'): SoundClip[] {
  return cat === 'all' ? SOUND_CLIPS : SOUND_CLIPS.filter((c) => c.category === cat);
}

function buildRounds(pool: SoundClip[]): SoundRound[] {
  return shuffle(pool).slice(0, ROUNDS).map((clip) => {
    const others = shuffle(pool.filter((c) => c.id !== clip.id)).slice(0, 3);
    return { clip, choices: shuffle([clip, ...others]) };
  });
}

export function useSoundQuizGame() {
  const { phase, current, begin, answer, reset } = useQuizSession<SoundRound>('sound-quiz');
  // Cancelled on restart and on unmount, so a pending advance never skips a
  // question in the next session.
  const advanceTimer = useTimeout();
  const [choicesRevealed, setChoicesRevealed] = useState(false);
  // "Play again" replays the category the child picked, not every sound.
  const [category, setCategory] = useState<SoundCategory | 'all'>('all');

  // Hide the choice grid again as soon as a new round loads
  useEffect(() => {
    setChoicesRevealed(false);
  }, [current]);

  // A sound still playing must not run on into the next game or page.
  useEffect(() => stopSoundFile, []);

  const startGame = useCallback((cat: SoundCategory | 'all') => {
    advanceTimer.clear();
    setCategory(cat);
    const rounds = buildRounds(poolFor(cat));
    preloadSoundFiles(rounds.map((round) => round.clip.sound.file));
    begin(rounds);
  }, [begin, advanceTimer]);

  const playSound = useCallback(() => {
    if (!current) return;
    setChoicesRevealed(true);
    void playSoundFile(current.clip.sound);
  }, [current]);

  const replaySound = useCallback(() => {
    if (!current) return;
    void playSoundFile(current.clip.sound);
  }, [current]);

  const selectAnswer = useCallback((clip: SoundClip) => {
    if (!current) return;
    stopSoundFile();
    const correct = clip.id === current.clip.id;
    answer(clip.id, correct);
    const spokenName = current.clip.nameNikud ?? current.clip.name;
    speakHebrew(correct ? `נָכוֹן! ${spokenName}` : `לֹא נָכוֹן. הַתְּשׁוּבָה הַנְּכוֹנָה הִיא ${spokenName}`, { interrupt: true });
    advanceTimer.set(() => useQuizGameStore.getState().nextQuestion(), ADVANCE_DELAY_MS);
  }, [current, answer, advanceTimer]);

  const restart = useCallback(() => {
    advanceTimer.clear();
    stopSoundFile();
    const rounds = buildRounds(poolFor(category));
    preloadSoundFiles(rounds.map((round) => round.clip.sound.file));
    reset(rounds);
  }, [reset, advanceTimer, category]);

  return { phase, current, choicesRevealed, startGame, playSound, replaySound, selectAnswer, restart };
}
