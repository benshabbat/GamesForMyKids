'use client';
import type { PlacedWord } from '../wordSearchStore';
import { GRID_SIZE } from '../wordSearchStore';
import { buildFoundColorMap, cellKey, type CellCoord } from '../wordSearchGeometry';
import { useWordSearchSelection } from '../hooks/useWordSearchSelection';

type Props = {
  grid: string[][];
  placed: PlacedWord[];
  found: Set<string>;
  onSelect: (cells: CellCoord[]) => boolean;
};

function cellClass(isWrong: boolean, isSelected: boolean, foundColor: string | undefined): string {
  if (isWrong) return 'bg-red-400 text-white scale-110';
  if (isSelected) return 'bg-yellow-300 text-gray-900 scale-105';
  if (foundColor) return `${foundColor} text-gray-900`;
  return 'bg-white/10 text-white hover:bg-white/20';
}

export default function SearchGrid({ grid, placed, found, onSelect }: Props) {
  const { containerRef, selectionKeys, wrongFlash, pointerHandlers } = useWordSearchSelection(onSelect);
  const foundColorMap = buildFoundColorMap(placed, found);

  return (
    <div
      ref={containerRef}
      // Column 0 must be the LEFT cell, as cellFromPoint counts columns from the left edge. The
      // page is RTL, which on its own lays the grid out mirrored: the finger then selected the
      // letters on the opposite side. Words run in all 8 directions, so LTR costs no reading.
      dir="ltr"
      className="relative w-full aspect-square select-none touch-none cursor-crosshair"
      {...pointerHandlers}
    >
      <div
        className="grid w-full h-full"
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}
      >
        {grid.map((row, r) =>
          row.map((letter, c) => {
            const key = cellKey(r, c);
            return (
              <div
                key={key}
                className={`flex items-center justify-center border border-white/10 font-extrabold text-lg sm:text-xl transition-colors duration-100 ${cellClass(
                  wrongFlash.has(key),
                  selectionKeys.has(key),
                  foundColorMap[key],
                )}`}
              >
                {letter}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
