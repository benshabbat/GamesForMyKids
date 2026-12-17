'use client';

import { makeStore } from '@/lib/stores/createStore';

interface DrawingStore {
  // Tool state
  currentColor: string;
  brushSize: number;
  isErasing: boolean;
  eraserSize: number;

  // Game state
  isGameStarted: boolean;
  isMobileDevice: boolean;

  // Canvas ops (registered by useDrawingCanvas)
  clearCanvas: () => void;
  registerClearCanvas: (fn: () => void) => void;
  saveDrawing: () => void;
  registerSaveDrawing: (fn: () => void) => void;

  // Tool actions
  setCurrentColor: (color: string) => void;
  setBrushSize: (size: number) => void;
  setIsErasing: (erasing: boolean) => void;
  toggleEraser: () => void;
  selectDrawMode: () => void;
  setEraserSize: (size: number) => void;

  // Game actions
  setIsGameStarted: (started: boolean) => void;
  setIsMobileDevice: (mobile: boolean) => void;
  startGame: () => void;
  stopGame: () => void;
}

export const useDrawingStore = makeStore<DrawingStore>('DrawingStore', (set) => ({
  // Tool state
  currentColor: '#000000',
  brushSize: 5,
  isErasing: false,
  eraserSize: 10,

  // Game state
  isGameStarted: false,
  isMobileDevice: false,

  // Canvas ops (registered by useDrawingCanvas on mount)
  clearCanvas: () => {},
  registerClearCanvas: (fn) => set({ clearCanvas: fn }),
  saveDrawing: () => {},
  registerSaveDrawing: (fn) => set({ saveDrawing: fn }),

  // Tool actions
  setCurrentColor: (color) => set({ currentColor: color }),
  setBrushSize: (size) => set({ brushSize: size }),
  setIsErasing: (erasing) => set({ isErasing: erasing }),
  toggleEraser: () => set((state) => ({ isErasing: !state.isErasing })),
  selectDrawMode: () => set({ isErasing: false }),
  setEraserSize: (size) => set({ eraserSize: size }),

  // Game actions
  setIsGameStarted: (started) => set({ isGameStarted: started }),
  setIsMobileDevice: (mobile) => set({ isMobileDevice: mobile }),
  startGame: () => set({ isGameStarted: true }),
  stopGame: () => set({ isGameStarted: false }),
}));
