'use client';
import { useEffect } from 'react';
import { WAVE_DATA } from './letterDefenderConfig';
import { useLetterDefenderStore } from './letterDefenderStore';
import { speak } from '@/lib/utils/speech/enhancedSpeechUtils';
import { isPageHidden } from '@/lib/utils/game/pageHidden';

const TICK_MS     = 900;   // ms between each step along the path
const SPAWN_MS    = 1800;  // ms between new words
const EXIT_MS     = 600;   // exit animation before a word is removed from the board
const FEEDBACK_MS = 1400;  // how long the ✅ / ❌ message stays

export function useLetterDefender() {
  const phase          = useLetterDefenderStore(s => s.phase);
  const wave           = useLetterDefenderStore(s => s.wave);
  const targetWord     = useLetterDefenderStore(s => s.targetWord);
  const enemies        = useLetterDefenderStore(s => s.enemies);
  const enemiesToSpawn = useLetterDefenderStore(s => s.enemiesToSpawn);
  const removals       = useLetterDefenderStore(s => s.removals);
  const feedback       = useLetterDefenderStore(s => s.feedback);
  const { tick, spawnNext, pruneDying, advanceWave, clearFeedback } = useLetterDefenderStore();

  // Announce the word to let through at the start of each wave
  useEffect(() => {
    if (phase === 'playing' && targetWord) {
      speak(`תְּנוּ לַמִּלָּה ${WAVE_DATA[wave]?.spoken ?? targetWord} לְהַגִּיעַ הַבַּיְתָה!`, { interrupt: true });
    }
  }, [wave, phase, targetWord]);

  // Game tick — every word steps one cell along the path
  useEffect(() => {
    if (phase !== 'playing') return;
    // The words wait while the child is away (hidden tab), instead of walking in unseen.
    const id = setInterval(() => { if (!isPageHidden()) tick(); }, TICK_MS);
    return () => clearInterval(id);
  }, [phase, tick]);

  // Spawner
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = setInterval(() => {
      if (enemiesToSpawn.length > 0 && !isPageHidden()) spawnNext();
    }, SPAWN_MS);
    return () => clearInterval(id);
  }, [phase, enemiesToSpawn, spawnNext]);

  // Remove words that left play once their exit animation has run
  useEffect(() => {
    if (removals === 0) return;
    const id = setTimeout(pruneDying, EXIT_MS);
    return () => clearTimeout(id);
  }, [removals, pruneDying]);

  useEffect(() => {
    if (!feedback) return;
    const id = setTimeout(clearFeedback, FEEDBACK_MS);
    return () => clearTimeout(id);
  }, [feedback, clearFeedback]);

  // Wave completion: nothing left to spawn and every word has left play
  useEffect(() => {
    if (phase !== 'playing') return;
    if (enemiesToSpawn.length > 0) return;
    if (enemies.some(e => !e.outcome)) return;
    const id = setTimeout(advanceWave, 800);
    return () => clearTimeout(id);
  }, [phase, enemies, enemiesToSpawn, advanceWave]);

  return useLetterDefenderStore();
}
