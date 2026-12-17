'use client';
import { useMazeStore } from './mazeStore';
import { useKeyboardControls } from '@/hooks/shared/game-controls';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';

export function useMazeGame() {
  const phase = useMazeStore(s => s.phase);
  const level = useMazeStore(s => s.level);
  const starsCollectedThisLevel = useMazeStore(s => s.starsCollectedThisLevel);
  const totalStarsCollected = useMazeStore(s => s.totalStarsCollected);
  const startGame = useMazeStore(s => s.startGame);
  const move = useMazeStore(s => s.move);
  const nextLevel = useMazeStore(s => s.nextLevel);
  const reset = useMazeStore(s => s.reset);

  // Save after every cleared maze (and the last one), so quitting between levels keeps the progress
  const { saveGameResultRef } = useGameCompletion('maze');
  usePhaseGameCompletion(
    phase,
    saveGameResultRef,
    () => ({ score: totalStarsCollected, level: level + 1 }),
    ['levelComplete', 'gameComplete'],
  );

  useKeyboardControls({
    ArrowUp: () => move('N'),
    ArrowDown: () => move('S'),
    ArrowLeft: () => move('W'),
    ArrowRight: () => move('E'),
  }, phase === 'playing');

  return { phase, level, starsCollectedThisLevel, totalStarsCollected, startGame, move, nextLevel, reset };
}
