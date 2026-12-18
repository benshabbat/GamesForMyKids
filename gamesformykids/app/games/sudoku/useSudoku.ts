'use client';
import { useEffect } from 'react';
import { useSudokuStore, solvedScore } from './sudokuStore';
import { generatePuzzle, type Difficulty } from './sudokuLogic';
import { speak } from '@/lib/utils/speech/enhancedSpeechUtils';
import { useKeyboardControls } from '@/hooks/shared/game-controls';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';

const DIFFICULTY_LEVEL: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };

export function useSudoku() {
  const store = useSudokuStore();
  const {
    phase, size, difficulty, applyPuzzle, errorCell, clearError, lockedCell, clearLocked,
    selected, selectCell, inputNumber,
  } = store;

  // Generate the puzzle off the render that shows the "generating" spinner,
  // so the UI can paint before the (potentially slow) backtracking solver runs.
  useEffect(() => {
    if (phase !== 'generating') return;
    const timer = setTimeout(() => {
      const { puzzle, solution, given } = generatePuzzle(size, difficulty);
      applyPuzzle(puzzle, solution, given);
    }, 30);
    return () => clearTimeout(timer);
  }, [phase, size, difficulty, applyPuzzle]);

  // Clear the transient wrong-answer flash. Held a bit longer than the CSS
  // transition so a child has time to register cause and effect.
  useEffect(() => {
    if (!errorCell) return;
    speak('אוֹפְּס, נַסּוּ שׁוּב', { interrupt: true });
    const timer = setTimeout(clearError, 800);
    return () => clearTimeout(timer);
  }, [errorCell, clearError]);

  // Clear the transient "can't overwrite this cell" flash.
  useEffect(() => {
    if (!lockedCell) return;
    const timer = setTimeout(clearLocked, 500);
    return () => clearTimeout(timer);
  }, [lockedCell, clearLocked]);

  // Save once per solved puzzle (playing → won).
  const { saveGameResultRef } = useGameCompletion('sudoku');
  usePhaseGameCompletion(
    phase,
    saveGameResultRef,
    () => ({ score: solvedScore(store.given, store.hintsLeft), level: DIFFICULTY_LEVEL[difficulty] }),
    ['won'],
  );

  // Speak a congratulation when the puzzle is solved.
  useEffect(() => {
    if (phase === 'won') speak('כָּל הַכָּבוֹד! הַסּוּדוֹקוּ נִפְתַּר!', { interrupt: true });
  }, [phase]);

  // Keyboard: digits fill the selected cell, arrows move selection.
  const moveSelection = (dr: number, dc: number) => {
    if (!selected) return;
    const nextRow = Math.min(size - 1, Math.max(0, selected.row + dr));
    const nextCol = Math.min(size - 1, Math.max(0, selected.col + dc));
    selectCell(nextRow, nextCol);
  };
  useKeyboardControls({
    ...Object.fromEntries(
      Array.from({ length: size }, (_, i) => [String(i + 1), () => inputNumber(i + 1)]),
    ),
    ArrowUp: () => moveSelection(-1, 0),
    ArrowDown: () => moveSelection(1, 0),
    ArrowLeft: () => moveSelection(0, -1),
    ArrowRight: () => moveSelection(0, 1),
  }, phase === 'playing');

  return store;
}
