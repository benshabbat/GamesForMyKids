// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render } from '@testing-library/react';

// The PostCSS/Tailwind pipeline is not available under Vitest; class names are irrelevant here.
vi.mock('@/app/games/drawing/drawing.module.css', () => ({ default: {} }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ back: vi.fn(), push: vi.fn() }) }));

import DrawingGameClient from '@/app/games/drawing/components/DrawingGameClient';
import { useDrawingStore } from '@/app/games/drawing/store/drawingStore';

const store = useDrawingStore;
const INITIAL = store.getState();

beforeEach(() => {
  vi.useFakeTimers();
  // jsdom has no canvas implementation; the drawing hook only needs getContext not to throw.
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  store.setState(INITIAL, true);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('DrawingGameClient', () => {
  // Free drawing has no time limit. An invisible 300-second countdown used to tick here
  // without ever being shown or doing anything when it ran out.
  it('runs no countdown timer while drawing', () => {
    render(<DrawingGameClient />);
    act(() => { store.getState().startGame(); });
    expect(vi.getTimerCount()).toBe(0);

    act(() => { vi.advanceTimersByTime(301_000); });
    expect(store.getState().isGameStarted).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('shares the touch layout flag with the canvas through the store', () => {
    Object.defineProperty(window, 'innerWidth', { value: 500, configurable: true });
    const { container } = render(<DrawingGameClient />);
    act(() => { store.getState().startGame(); });

    expect(store.getState().isMobileDevice).toBe(true);
    const canvas = container.querySelector('canvas')!;
    expect(canvas.getAttribute('width')).toBe('600');
    expect(canvas.getAttribute('height')).toBe('400');
  });
});

describe('DrawingGameClient clear button', () => {
  function renderStarted() {
    const clearCanvas = vi.fn();
    const utils = render(<DrawingGameClient />);
    act(() => { store.getState().startGame(); });
    // useDrawingCanvas registers the real clear on mount; swap in a spy afterwards.
    act(() => { store.getState().registerClearCanvas(clearCanvas); });
    return { ...utils, clearCanvas };
  }

  it('shows a single "נקה הכל" button', () => {
    const { getAllByRole } = renderStarted();
    expect(getAllByRole('button', { name: /נקה הכל/ })).toHaveLength(1);
  });

  it('asks before clearing, and keeps the drawing when the child cancels', () => {
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const { getByRole, clearCanvas } = renderStarted();

    fireEvent.click(getByRole('button', { name: /נקה הכל/ }));

    expect(confirmSpy).toHaveBeenCalledTimes(1);
    expect(clearCanvas).not.toHaveBeenCalled();
  });

  it('clears once the clear is confirmed', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const { getByRole, clearCanvas } = renderStarted();

    fireEvent.click(getByRole('button', { name: /נקה הכל/ }));

    expect(clearCanvas).toHaveBeenCalledTimes(1);
  });
});
