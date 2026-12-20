'use client';

import { useRef, useEffect } from 'react';
import type React from 'react';
import { useHebrewLettersStore } from '../../store/hebrewLettersStore';
import { pointerToCanvas } from '@/hooks/canvas/pointerToCanvas';
import { STROKE_COLORS, STROKE_WIDTHS } from '../../constants/hebrewLettersConstants';

interface UseWritingCanvasParams {
  width: number;
  height: number;
  backgroundColor: string;
}

export function useWritingCanvas({ width, height, backgroundColor }: UseWritingCanvasParams) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);

  const drawingState = useHebrewLettersStore((s) => s.drawingState);
  const {
    updateDrawingState,
    clearCanvas: clearCanvasState,
    saveCanvasState,
    undoLastAction,
    initializeCanvas,
    startDrawing: startDrawingStore,
    continueDrawing,
    stopDrawing: stopDrawingStore,
    resetCanvas,
  } = useHebrewLettersStore();

  // Logical (CSS px) size of the drawing surface — `width` capped to the space it really has.
  const logicalSizeRef = useRef({ width, height });

  // Size the canvas once per mount / size change. This effect owns the bitmap size: the <canvas>
  // gets no width/height attributes from React, because re-applying them (the store's size
  // differs from this step's on its first visit) wiped the bitmap and reset the context —
  // strokes became 1px black and, on phones (devicePixelRatio 2–3), landed at a fraction of the
  // finger's position.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fit the width to the container instead of letting CSS shrink an 800px canvas into a
    // phone screen, which squashed the letter guide and the strokes sideways.
    const parent = canvas.parentElement;
    let fitWidth = width;
    if (parent && parent.clientWidth > 0) {
      const cs = window.getComputedStyle(parent);
      const inner = parent.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      if (inner > 0) fitWidth = Math.min(width, Math.floor(inner));
    }
    logicalSizeRef.current = { width: fitWidth, height };

    const dpr = window.devicePixelRatio || 1;
    canvas.width  = fitWidth * dpr;
    canvas.height = height * dpr;
    canvas.style.width  = `${fitWidth}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const { currentStrokeColor, currentStrokeWidth } = useHebrewLettersStore.getState().drawingState;
    ctx.strokeStyle = currentStrokeColor;
    ctx.lineWidth = currentStrokeWidth;

    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, fitWidth, height);

    contextRef.current = ctx;
    // The guide overlay sizes itself from the store.
    initializeCanvas(fitWidth, height, backgroundColor);
  }, [initializeCanvas, width, height, backgroundColor]);

  // עדכון צבע/עובי על שינוי state
  useEffect(() => {
    const ctx = contextRef.current;
    if (!ctx) return;
    ctx.strokeStyle = drawingState.currentStrokeColor;
    ctx.lineWidth = drawingState.currentStrokeWidth;
  }, [drawingState.currentStrokeColor, drawingState.currentStrokeWidth]);

  // pointerToCanvas returns bitmap (physical) pixels; the context is pre-scaled by the DPR, so
  // the stroke coordinates are logical (CSS-sized) pixels: divide the DPR back out.
  const toLogical = (canvas: HTMLCanvasElement, clientX: number, clientY: number) => {
    const dpr = window.devicePixelRatio || 1;
    const { x, y } = pointerToCanvas(canvas, clientX, clientY);
    return { x: x / dpr, y: y / dpr };
  };

  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    return toLogical(canvas, e.clientX, e.clientY);
  };

  const getTouchPos = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const touch = e.touches[0];
    if (!canvas || !touch) return { x: 0, y: 0 };
    return toLogical(canvas, touch.clientX, touch.clientY);
  };

  const startDrawing = (x: number, y: number) => {
    const ctx = contextRef.current;
    if (!ctx) return;
    const imageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
    saveCanvasState(imageData);
    startDrawingStore(x, y);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (x: number, y: number) => {
    if (!drawingState.isDrawing) return;
    const ctx = contextRef.current;
    if (!ctx) return;
    continueDrawing(x, y);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!drawingState.isDrawing) return;
    const ctx = contextRef.current;
    if (!ctx) return;
    stopDrawingStore();
    ctx.closePath();
  };

  const clearCanvas = () => {
    const ctx = contextRef.current;
    if (!ctx) return;
    clearCanvasState();
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, logicalSizeRef.current.width, logicalSizeRef.current.height);
  };

  // Back to default colour/width/guide, keeping this canvas's real size (the store's defaults are
  // 800×400, which would mis-size the guide overlay).
  const fullReset = () => {
    resetCanvas();
    const { width: w, height: h } = logicalSizeRef.current;
    initializeCanvas(w, h, backgroundColor);
    clearCanvas();
  };

  const undoLastStroke = () => {
    const ctx = contextRef.current;
    if (!ctx || drawingState.paths.length === 0) return;
    const lastState = drawingState.paths[drawingState.paths.length - 1]!;
    ctx.putImageData(lastState, 0, 0);
    undoLastAction();
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'my-hebrew-letter.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const changeStrokeColor = (color: string) => updateDrawingState({ currentStrokeColor: color });
  const changeStrokeWidth = (strokeWidth: number) => updateDrawingState({ currentStrokeWidth: strokeWidth });
  const toggleGuide = () => updateDrawingState({ showLetterGuide: !drawingState.showLetterGuide });

  const onMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y } = getMousePos(e);
    startDrawing(x, y);
  };

  const onMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const { x, y } = getMousePos(e);
    draw(x, y);
  };

  const onTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const { x, y } = getTouchPos(e);
    startDrawing(x, y);
  };

  const onTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const { x, y } = getTouchPos(e);
    draw(x, y);
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    stopDrawing();
  };

  return {
    canvasRef,
    drawingState,
    strokeColors: STROKE_COLORS,
    strokeWidths: STROKE_WIDTHS,
    fullReset,
    getMousePos,
    getTouchPos,
    startDrawing,
    draw,
    stopDrawing,
    clearCanvas,
    undoLastStroke,
    downloadCanvas,
    changeStrokeColor,
    changeStrokeWidth,
    toggleGuide,
    onMouseDown,
    onMouseMove,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  };
}
