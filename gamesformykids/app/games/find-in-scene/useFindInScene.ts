'use client';
import { useEffect } from 'react';
import { useFindInSceneStore } from './findInSceneStore';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';
import { numberWord } from '@/lib/utils/speech/hebrewCount';
import { SCENES } from './components/sceneData';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import { isPageHidden } from '@/lib/utils/game/pageHidden';

// All prompt categories are masculine plurals (פֵּירוֹת, יְרָקוֹת, מִשְׂחָקִים...), so the spoken count is masculine.
// From 3 up the number before a noun is the plain number word (1 and 2 change form; no prompt asks for them).
const spokenPrompt = (text: string): string =>
  text.replace(/\d+/, (n) => (Number(n) >= 3 && numberWord(Number(n), false)) || n);

export function useFindInScene() {
  const phase     = useFindInSceneStore(s => s.phase);
  const scene     = useFindInSceneStore(s => s.scene);
  const prompt    = useFindInSceneStore(s => s.prompt);
  const targetIds = useFindInSceneStore(s => s.targetIds);
  const foundIds  = useFindInSceneStore(s => s.foundIds);
  const wrongId   = useFindInSceneStore(s => s.wrongId);
  const timeLeft  = useFindInSceneStore(s => s.timeLeft);
  const score     = useFindInSceneStore(s => s.score);
  const { startRound, tapObject, clearWrong, tick, resetGame } = useFindInSceneStore();

  // Save once per round (playing → result: all found or time up), the score the result card shows.
  const { saveGameResultRef } = useGameCompletion('find-in-scene');
  usePhaseGameCompletion(phase, saveGameResultRef, () => ({ score, level: 1 }), ['result']);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'playing') return;
    const interval = setInterval(() => { if (!isPageHidden()) tick(); }, 1000);
    return () => clearInterval(interval);
  }, [phase, tick]);

  // Clear the "wrong tap" shake flag after a short delay
  useEffect(() => {
    if (!wrongId) return;
    const timeout = setTimeout(() => clearWrong(wrongId), 600);
    return () => clearTimeout(timeout);
  }, [wrongId, clearWrong]);

  // Speak the prompt only when a round starts (not after every correct tap — that would cut off the object's label)
  useEffect(() => {
    if (phase === 'playing') speakHebrew(spokenPrompt(prompt.text), { interrupt: true });
  }, [phase, prompt.text]);

  // Announce the outcome once, when the round ends. No taps happen after that, so the counts are fixed.
  useEffect(() => {
    if (phase !== 'result') return;
    const won = foundIds.size >= targetIds.size;
    speakHebrew(won ? 'מְעֻלֶּה! מָצָאתָ אֶת כֻּלָּם!' : 'נִגְמַר הַזְּמַן — בּוֹא נְנַסֶּה שׁוּב!', { interrupt: true });
  }, [phase, foundIds.size, targetIds.size]);

  const handleStart = (sceneId: string) => {
    startRound(sceneId);
  };

  const handleTap = (objectId: string) => {
    const result = tapObject(objectId);
    if (result === 'correct') {
      const obj = scene.objects.find(o => o.id === objectId);
      if (obj) speakHebrew(obj.label, { interrupt: true });
    }
  };

  return {
    phase, scene, scenes: SCENES, prompt, targetIds, foundIds, wrongId,
    timeLeft, score,
    handleStart, handleTap, resetGame,
  };
}
