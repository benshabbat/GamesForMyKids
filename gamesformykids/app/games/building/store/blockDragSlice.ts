import type { StateCreator } from 'zustand';
import type { BuildingStore } from './buildingStore';
import type { Block, DragState } from '../types';
import { calcDragPosition } from './blockDragUtils';

// ── Types ─────────────────────────────────────────────────────────────────────

export type BlockDragSlice = {
  dragState: DragState;
  handleMouseDown: (e: React.MouseEvent, block: Block) => void;
  handleTouchStart: (e: React.TouchEvent, block: Block) => void;
  handleMouseMove: (e: React.MouseEvent) => void;
  handleTouchMove: (e: React.TouchEvent) => void;
  handleMouseUp: () => void;
  handleTouchEnd: () => void;
};

// ── Slice ─────────────────────────────────────────────────────────────────────

type ClientPoint = { clientX: number; clientY: number };

export const createBlockDragSlice: StateCreator<BuildingStore, [], [], BlockDragSlice> = (set, get) => {
  // Mouse and touch share these; the handlers only pick the event (or its first touch) as `point`.
  const startDrag = (point: ClientPoint, block: Block) => {
    const { canvasEl, blocks } = get();
    const rect = canvasEl?.getBoundingClientRect();
    if (!rect) return;
    set({
      dragState: {
        isDragging: true,
        dragOffset: { x: point.clientX - rect.left - block.x, y: point.clientY - rect.top - block.y },
        draggedBlock: block,
      },
      blocks: [...blocks.filter((b) => b.id !== block.id), block],
    });
  };

  const moveDrag = (point: ClientPoint) => {
    const { dragState, canvasEl, showGrid } = get();
    if (!dragState.isDragging || !dragState.draggedBlock) return;
    const rect = canvasEl?.getBoundingClientRect();
    if (!rect) return;
    const pos = calcDragPosition(point.clientX, point.clientY, rect, dragState.dragOffset, showGrid);
    set((s) => ({
      blocks: s.blocks.map((b) =>
        b.id === dragState.draggedBlock!.id ? { ...b, ...pos } : b,
      ),
    }));
  };

  return {
    dragState: {
      isDragging: false,
      dragOffset: { x: 0, y: 0 },
      draggedBlock: null,
    },

    handleMouseDown: (e, block) => {
      e.preventDefault();
      startDrag(e, block);
    },

    handleTouchStart: (e, block) => {
      e.preventDefault();
      startDrag(e.touches[0]!, block);
    },

    handleMouseMove: (e) => moveDrag(e),

    handleTouchMove: (e) => moveDrag(e.touches[0]!),

    handleMouseUp: () => {
      const { dragState, blocks } = get();
      const dragged = dragState.draggedBlock;
      if (dragState.isDragging && dragged) {
        // Only a real move is an undo step — a tap (and the mouse events a phone fires after it)
        // would otherwise fill the history with no-op entries.
        const current = blocks.find((b) => b.id === dragged.id);
        if (current && (current.x !== dragged.x || current.y !== dragged.y)) {
          get().addToHistory(blocks);
        }
      }
      set({ dragState: { isDragging: false, dragOffset: { x: 0, y: 0 }, draggedBlock: null } });
    },

    handleTouchEnd: () => get().handleMouseUp(),
  };
};
