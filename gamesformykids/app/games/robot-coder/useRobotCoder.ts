'use client';
import { useEffect } from 'react';
import { useRobotCoderStore } from './robotCoderStore';
import { LEVELS } from './components/LevelData';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';

export function useRobotCoder() {
  const phase          = useRobotCoderStore(s => s.phase);
  const levelIdx       = useRobotCoderStore(s => s.levelIdx);
  const level          = useRobotCoderStore(s => s.level);
  const commands       = useRobotCoderStore(s => s.commands);
  const robotPos       = useRobotCoderStore(s => s.robotPos);
  const collectedLetters = useRobotCoderStore(s => s.collectedLetters);
  const animStep       = useRobotCoderStore(s => s.animStep);
  const { startGame, nextLevel, addCommand, removeCommand, clearCommands, run, executeStep, resetLevel, resetGame } = useRobotCoderStore();

  // Drive step-by-step animation
  useEffect(() => {
    if (phase !== 'running') return;
    if (animStep >= commands.length) return;
    const timer = setTimeout(() => {
      executeStep();
    }, 450);
    return () => clearTimeout(timer);
  }, [phase, animStep, commands.length, executeStep]);

  // Speak feedback on phase change
  useEffect(() => {
    if (phase === 'success') {
      speakHebrew(`${level.targetWordNikud}! כָּל הַכָּבוֹד!`);
    } else if (phase === 'fail') {
      speakHebrew('לֹא הִצְלַחְנוּ — בּוֹא נְנַסֶּה שׁוּב!');
    }
  }, [phase, level.targetWordNikud]);

  // Save each solved level. Writing and running the program both count as playing the level,
  // so the save fires on (editing | running) → success, the same score the result card shows.
  const { saveGameResultRef } = useGameCompletion('robot-coder');
  usePhaseGameCompletion(
    phase === 'editing' || phase === 'running' ? 'playing' : phase,
    saveGameResultRef,
    () => ({ score: (levelIdx + 1) * 100, level: levelIdx + 1 }),
    ['success'],
  );

  return {
    phase, levelIdx, level, commands, robotPos, collectedLetters, animStep,
    totalLevels: LEVELS.length,
    startGame, nextLevel, addCommand, removeCommand, clearCommands, run, resetLevel, resetGame,
  };
}
