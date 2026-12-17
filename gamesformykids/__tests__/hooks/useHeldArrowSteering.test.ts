// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useHeldArrowSteering } from '@/hooks/shared/game-controls';

const press = (key: string, type: 'keydown' | 'keyup') =>
  act(() => { window.dispatchEvent(new KeyboardEvent(type, { key })); });

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

describe('useHeldArrowSteering', () => {
  it('moves every frame while an arrow is held, and stops on release', () => {
    const moveBy = vi.fn();
    renderHook(() => useHeldArrowSteering({ speed: 8, moveBy, canMove: () => true }));

    press('ArrowLeft', 'keydown');
    act(() => { vi.advanceTimersByTime(16 * 3); });
    expect(moveBy).toHaveBeenCalledTimes(3);
    expect(moveBy).toHaveBeenLastCalledWith(-8);

    press('ArrowLeft', 'keyup');
    press('ArrowRight', 'keydown');
    moveBy.mockClear();
    act(() => { vi.advanceTimersByTime(16); });
    expect(moveBy).toHaveBeenCalledExactlyOnceWith(8);

    press('ArrowRight', 'keyup');
    moveBy.mockClear();
    act(() => { vi.advanceTimersByTime(16 * 5); });
    expect(moveBy).not.toHaveBeenCalled();
  });

  it('does nothing while canMove is false, and stops after unmount', () => {
    const moveBy = vi.fn();
    let playing = false;
    const { unmount } = renderHook(() => useHeldArrowSteering({ speed: 5, moveBy, canMove: () => playing }));

    press('ArrowRight', 'keydown');
    act(() => { vi.advanceTimersByTime(16 * 3); });
    expect(moveBy).not.toHaveBeenCalled();

    playing = true;
    act(() => { vi.advanceTimersByTime(16); });
    expect(moveBy).toHaveBeenCalledExactlyOnceWith(5);

    unmount();
    moveBy.mockClear();
    act(() => { vi.advanceTimersByTime(16 * 5); });
    expect(moveBy).not.toHaveBeenCalled();
  });

  it('on-screen arrows step once on press, keep moving while held and stop on release', () => {
    const moveBy = vi.fn();
    const { result } = renderHook(() => useHeldArrowSteering({ speed: 8, moveBy, canMove: () => true }));

    act(() => { result.current.pressRight(); });
    expect(moveBy).toHaveBeenCalledExactlyOnceWith(8);

    moveBy.mockClear();
    act(() => { vi.advanceTimersByTime(16 * 3); });
    expect(moveBy).toHaveBeenCalledTimes(3);

    act(() => { result.current.releaseRight(); });
    moveBy.mockClear();
    act(() => { vi.advanceTimersByTime(16 * 3); });
    expect(moveBy).not.toHaveBeenCalled();

    act(() => { result.current.pressLeft(); });
    expect(moveBy).toHaveBeenLastCalledWith(-8);
    act(() => { result.current.releaseLeft(); });
  });

  it('ignores on-screen presses while canMove is false', () => {
    const moveBy = vi.fn();
    const { result } = renderHook(() => useHeldArrowSteering({ speed: 8, moveBy, canMove: () => false }));
    act(() => { result.current.pressLeft(); vi.advanceTimersByTime(16 * 3); });
    expect(moveBy).not.toHaveBeenCalled();
  });
});
