'use client';
import { useRef, useState } from 'react';
import { useTimeout } from '@/hooks/shared/useTimeout';
import { GRID_SIZE } from '../wordSearchStore';
import { cellFromPoint, cellKey, getLineCells, type CellCoord } from '../wordSearchGeometry';

const WRONG_FLASH_MS = 400;

/**
 * Drag-to-select a straight run of letters. On release the run is passed to
 * `onSelect`; a run it rejects flashes red briefly.
 */
export function useWordSearchSelection(onSelect: (cells: CellCoord[]) => boolean) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrongFlashTimer = useTimeout();
  const [dragging, setDragging] = useState(false);
  const [startCell, setStartCell] = useState<CellCoord | null>(null);
  const [currentCell, setCurrentCell] = useState<CellCoord | null>(null);
  const [wrongFlash, setWrongFlash] = useState<Set<string>>(new Set());

  const selection = startCell && currentCell ? getLineCells(startCell, currentCell) : [];
  const selectionKeys = new Set(selection.map(([r, c]) => cellKey(r, c)));

  const cellAt = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    return el ? cellFromPoint(el.getBoundingClientRect(), clientX, clientY, GRID_SIZE) : null;
  };

  const clearSelection = () => {
    setStartCell(null);
    setCurrentCell(null);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    const cell = cellAt(e.clientX, e.clientY);
    if (!cell) return;
    containerRef.current?.setPointerCapture(e.pointerId);
    setDragging(true);
    setStartCell(cell);
    setCurrentCell(cell);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    e.preventDefault();
    const cell = cellAt(e.clientX, e.clientY);
    if (cell) setCurrentCell(cell);
  };

  const onPointerUp = () => {
    if (!dragging || !startCell || !currentCell) return;
    setDragging(false);
    const cells = getLineCells(startCell, currentCell);
    clearSelection();
    if (cells.length < 2) return;
    if (!onSelect(cells)) {
      setWrongFlash(new Set(cells.map(([r, c]) => cellKey(r, c))));
      wrongFlashTimer.set(() => setWrongFlash(new Set()), WRONG_FLASH_MS);
    }
  };

  return {
    containerRef,
    selectionKeys,
    wrongFlash,
    pointerHandlers: { onPointerDown, onPointerMove, onPointerUp },
  };
}
