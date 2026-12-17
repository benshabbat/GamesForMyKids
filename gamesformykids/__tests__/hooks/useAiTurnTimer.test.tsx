// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, renderHook } from '@testing-library/react';
import { useAiTurnTimer } from '@/hooks/shared/useAiTurnTimer';

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('useAiTurnTimer', () => {
  it('fires once after the delay while active', () => {
    const fire = vi.fn();
    renderHook(() => useAiTurnTimer(true, 500, fire));
    act(() => { vi.advanceTimersByTime(499); });
    expect(fire).not.toHaveBeenCalled();
    act(() => { vi.advanceTimersByTime(1); });
    expect(fire).toHaveBeenCalledTimes(1);
  });

  it('does nothing while inactive', () => {
    const fire = vi.fn();
    renderHook(() => useAiTurnTimer(false, 500, fire));
    act(() => { vi.advanceTimersByTime(5000); });
    expect(fire).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('cancels the pending move when it stops being active', () => {
    const fire = vi.fn();
    const { rerender } = renderHook(({ active }) => useAiTurnTimer(active, 500, fire), { initialProps: { active: true } });
    rerender({ active: false });
    act(() => { vi.advanceTimersByTime(5000); });
    expect(fire).not.toHaveBeenCalled();
  });

  it('re-arms when the reset key changes (the computer keeps the turn)', () => {
    const fire = vi.fn();
    const { rerender } = renderHook(({ key }) => useAiTurnTimer(true, 500, fire, key), { initialProps: { key: 1 } });
    act(() => { vi.advanceTimersByTime(500); });
    expect(fire).toHaveBeenCalledTimes(1);
    rerender({ key: 2 });
    act(() => { vi.advanceTimersByTime(500); });
    expect(fire).toHaveBeenCalledTimes(2);
  });

  it('runs the latest callback and cleans up on unmount', () => {
    const first = vi.fn();
    const second = vi.fn();
    const { rerender, unmount } = renderHook(({ cb }) => useAiTurnTimer(true, 500, cb), { initialProps: { cb: first } });
    rerender({ cb: second });
    act(() => { vi.advanceTimersByTime(500); });
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);

    const third = vi.fn();
    const r = renderHook(() => useAiTurnTimer(true, 500, third, 'x'));
    r.unmount();
    unmount();
    act(() => { vi.advanceTimersByTime(5000); });
    expect(third).not.toHaveBeenCalled();
  });
});
