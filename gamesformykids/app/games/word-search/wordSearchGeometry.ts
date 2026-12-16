import type { PlacedWord } from './wordSearchStore';

export type CellCoord = [number, number];

const FOUND_COLORS = [
  'bg-yellow-300', 'bg-green-300', 'bg-blue-300', 'bg-pink-300',
  'bg-purple-300', 'bg-orange-300', 'bg-teal-300', 'bg-red-300',
];

export function cellKey(r: number, c: number): string {
  return `${r},${c}`;
}

/**
 * Cells on the straight line from `start` to `end`: horizontal, vertical or a
 * 45° diagonal. Any other drag angle collapses to just the start cell.
 */
export function getLineCells(start: CellCoord, end: CellCoord): CellCoord[] {
  const [r0, c0] = start;
  const [r1, c1] = end;
  const dr = r1 - r0;
  const dc = c1 - c0;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  if (steps === 0) return [start];
  const isDiagonal = Math.abs(dr) === Math.abs(dc);
  const isHoriz = dr === 0;
  const isVert = dc === 0;
  if (!isHoriz && !isVert && !isDiagonal) return [start];
  const sr = dr === 0 ? 0 : dr / Math.abs(dr);
  const sc = dc === 0 ? 0 : dc / Math.abs(dc);
  return Array.from({ length: steps + 1 }, (_, i) => [r0 + i * sr, c0 + i * sc] as CellCoord);
}

/** Grid cell under a pointer, or null when it falls outside the grid. */
export function cellFromPoint(rect: DOMRect, clientX: number, clientY: number, gridSize: number): CellCoord | null {
  const col = Math.floor((clientX - rect.left) / (rect.width / gridSize));
  const row = Math.floor((clientY - rect.top) / (rect.height / gridSize));
  if (row < 0 || row >= gridSize || col < 0 || col >= gridSize) return null;
  return [row, col];
}

/** Highlight colour per cell of every found word, one colour per word in order found. */
export function buildFoundColorMap(placed: readonly PlacedWord[], found: ReadonlySet<string>): Record<string, string> {
  const map: Record<string, string> = {};
  placed.filter((pw) => found.has(pw.word)).forEach((pw, i) => {
    pw.cells.forEach(([r, c]) => {
      map[cellKey(r, c)] = FOUND_COLORS[i % FOUND_COLORS.length]!;
    });
  });
  return map;
}
