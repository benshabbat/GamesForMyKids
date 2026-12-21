'use client';

import { usePuzzleGame } from '../usePuzzleGame';
import GridCell from './GridCell';

export default function PuzzleGrid() {
  const { selectedPuzzle, difficulty, placedPieces } = usePuzzleGame();

  const gridSize = selectedPuzzle?.gridSize || difficulty;
  const gridSide = Math.sqrt(gridSize);
  const puzzleTitle = selectedPuzzle ? `🎯 ${selectedPuzzle.name}` : '🎯 לוח הפאזל';

  return (
    <div className="bg-white rounded-2xl p-2 sm:p-6 shadow-xl">
      <h3 className="text-base sm:text-xl font-bold text-center mb-1 sm:mb-4 text-gray-800">{puzzleTitle}</h3>
      <div
        className="grid gap-1.5 sm:gap-2 mx-auto bg-gray-200 p-2 sm:p-4 rounded-lg shadow-inner [--gw:min(400px,90vw,34dvh)] sm:[--gw:min(400px,90vw)]"
        style={{
          // minmax(0, 1fr) so the cells shrink to fit a 320px screen instead of overflowing it
          gridTemplateColumns: `repeat(${gridSide}, minmax(0, 1fr))`,
          maxWidth: 'var(--gw)',
          width: '100%',
          direction: 'ltr',
        }}
      >
        {Array.from({ length: gridSize }, (_, index) => (
          <GridCell
            key={`grid-${index}-${placedPieces[index]?.id || 'empty'}`}
            index={index}
            row={Math.floor(index / gridSide)}
            col={index % gridSide}
            piece={placedPieces[index] ?? undefined}
          />
        ))}
      </div>
    </div>
  );
}
