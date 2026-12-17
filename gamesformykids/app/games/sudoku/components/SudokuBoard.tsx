'use client';
import type { CellPos } from '../sudokuStore';
import type { SudokuGrid } from '../sudokuLogic';

interface Props {
  puzzle: SudokuGrid;
  given: boolean[][];
  size: number;
  boxRows: number;
  boxCols: number;
  selected: CellPos | null;
  errorCell: CellPos | null;
  lockedCell: CellPos | null;
  onSelect: (row: number, col: number) => void;
}

export default function SudokuBoard({
  puzzle, given, size, boxRows, boxCols, selected, errorCell, lockedCell, onSelect,
}: Props) {
  // Cells grow up to 50px / 62px on tablets and desktop, and shrink with the screen so the
  // board always fits a phone: 100vw minus the page padding (2×16px) and the board's own
  // padding (2×4px), with a few px to spare. A fixed 38px minimum made the 9×9 board 350px
  // wide — wider than a 320–375px phone.
  const cellSize = size === 9
    ? 'min(50px, calc((100vw - 48px) / 9))'
    : 'min(62px, calc((100vw - 48px) / 6))';

  return (
    <div
      // LTR so the grid flows left-to-right — box-boundary borders are computed for
      // left-to-right column indices.
      dir="ltr"
      className="grid bg-gray-700 rounded-xl p-1 select-none shadow-lg"
      style={{ gridTemplateColumns: `repeat(${size}, ${cellSize})` }}
    >
      {puzzle.map((row, r) =>
        row.map((value, c) => {
          const isGiven = given[r]?.[c] ?? false;
          const isSelected = selected?.row === r && selected?.col === c;
          const isPeer =
            !!selected &&
            !isSelected &&
            (selected.row === r ||
              selected.col === c ||
              (Math.floor(selected.row / boxRows) === Math.floor(r / boxRows) &&
                Math.floor(selected.col / boxCols) === Math.floor(c / boxCols)));
          const isSameValue =
            !!selected && value !== 0 && puzzle[selected.row]?.[selected.col] === value;
          const isError = errorCell?.row === r && errorCell?.col === c;
          const isLocked = lockedCell?.row === r && lockedCell?.col === c;

          const rightBorder = (c + 1) % boxCols === 0 && c !== size - 1;
          const bottomBorder = (r + 1) % boxRows === 0 && r !== size - 1;

          // Exactly one bg/text pair wins — never mix them, or Tailwind's
          // cascade order (not class-list order) picks a winner and can
          // leave entered digits low-contrast against the selected fill.
          let bg = isGiven ? 'bg-gray-100' : 'bg-white';
          let text = isGiven ? 'text-gray-900' : 'text-blue-700';
          if (!isSelected && isSameValue) bg = 'bg-blue-200';
          if (!isSelected && isPeer && !isSameValue) bg = 'bg-blue-50';
          if (isSelected) { bg = 'bg-blue-400'; text = 'text-white'; }
          if (isLocked && !isError) bg = 'bg-amber-200';
          if (isError) bg = 'bg-red-300';

          return (
            <button
              key={`${r}-${c}`}
              onClick={() => onSelect(r, c)}
              aria-label={`שורה ${r + 1}, עמודה ${c + 1}${value !== 0 ? `, ${value}` : ''}`}
              className={[
                'flex items-center justify-center font-bold transition-colors duration-150',
                bg,
                text,
                isSelected ? 'ring-2 ring-inset ring-blue-700 z-10' : '',
                isError || (isLocked && !isError) ? 'animate-pulse' : '',
                // Each shared edge is drawn by exactly one cell (right/bottom only) so
                // adjacent 1px borders never stack into an uneven 2px line, and box
                // separators stay a clean, consistent 2px regardless of neighbors.
                c !== size - 1
                  ? rightBorder
                    ? 'border-r-2 border-r-gray-700'
                    : 'border-r border-r-gray-300'
                  : '',
                r !== size - 1
                  ? bottomBorder
                    ? 'border-b-2 border-b-gray-700'
                    : 'border-b border-b-gray-300'
                  : '',
                size === 9 ? 'text-lg' : 'text-2xl',
              ].join(' ')}
              style={{ width: cellSize, height: cellSize }}
            >
              {value !== 0 ? value : ''}
            </button>
          );
        }),
      )}
    </div>
  );
}
