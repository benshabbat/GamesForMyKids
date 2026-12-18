'use client';

import { useCallback, useEffect } from 'react';
import { useCrosswordStore } from './crosswordStore';
import CrosswordMenuScreen from './components/CrosswordMenuScreen';
import CrosswordResultScreen from './components/CrosswordResultScreen';
import CrosswordPlayScreen from './components/CrosswordPlayScreen';
import { ANSWER_NIKUD } from './data/answerNikud';
import { speakHebrew, cancelSpeech } from '@/lib/utils/speech/speaker';
import { createPhaseGameHook } from '@/hooks/shared/progress/createPhaseGameHook';

const useCrosswordGame = createPhaseGameHook(
  useCrosswordStore,
  'crossword',
  (s) => ({ score: s.score, level: s.puzzleIndex + 1 }),
  ['result'],
);

export default function CrosswordClient() {
  useEffect(() => () => cancelSpeech(), []);
  const {
    phase, puzzle, grid, selectedClue, selectedCell, score, completedClues,
    startGame, selectClue, selectCell, typeLetter, deleteLastLetter, nextPuzzle, restart,
  } = useCrosswordGame();

  const handleSelectClue = useCallback((clue: Parameters<typeof selectClue>[0]) => {
    selectClue(clue);
    speakHebrew(clue.clue, { interrupt: true });
  }, [selectClue]);

  const handleCellClick = useCallback((row: number, col: number) => {
    selectCell(row, col);
    const { selectedClue: clue } = useCrosswordStore.getState();
    if (clue) speakHebrew(clue.clue, { interrupt: true });
  }, [selectCell]);

  const handleLetter = useCallback((letter: string) => {
    const before = useCrosswordStore.getState().completedClues;
    typeLetter(letter);
    // Praise each word the moment it is finished (a letter can finish a crossing word too) —
    // not again when a letter of an already-finished word is retyped.
    const { completedClues: after, puzzle: p } = useCrosswordStore.getState();
    const justDone = p?.clues.find((c) => after.has(c.number) && !before.has(c.number));
    if (justDone) speakHebrew(`כָּל הַכָּבוֹד! ${ANSWER_NIKUD[justDone.answer] ?? justDone.answer}!`, { interrupt: true });
  }, [typeLetter]);

  if (phase === 'menu') {
    return <CrosswordMenuScreen onStart={startGame} />;
  }

  if (phase === 'result') {
    return <CrosswordResultScreen score={score} onNextPuzzle={nextPuzzle} onRestart={restart} />;
  }

  if (!puzzle || !grid.length) return null;

  return (
    <CrosswordPlayScreen
      puzzle={puzzle}
      grid={grid}
      selectedClue={selectedClue}
      selectedCell={selectedCell}
      completedClues={completedClues}
      onCellClick={handleCellClick}
      onLetter={handleLetter}
      onDelete={deleteLastLetter}
      onSelectClue={handleSelectClue}
      onRestart={restart}
    />
  );
}
