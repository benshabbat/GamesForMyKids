// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { act, renderHook } from '@testing-library/react';

const push = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ push, back: vi.fn() }) }));

import { formatPlayTime, useScreenTimeLimit } from '@/hooks/shared/app/useScreenTimeLimit';
import { useScreenTimeStore } from '@/lib/stores/screenTimeStore';

const NOW = Date.UTC(2026, 0, 1, 12, 0, 0);
const minutesAgo = (m: number) => NOW - m * 60_000;

afterEach(() => {
  vi.useRealTimers();
});

describe('formatPlayTime', () => {
  it('reads minutes, then hours and minutes', () => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    expect(formatPlayTime(null)).toBe('0 דקות');
    expect(formatPlayTime(minutesAgo(35))).toBe('35 דקות');
    expect(formatPlayTime(minutesAgo(120))).toBe('שעתיים');
    expect(formatPlayTime(minutesAgo(125))).toBe('שעתיים ו-5 דקות');
    expect(formatPlayTime(minutesAgo(185))).toBe('3 שעות ו-5 דקות');
  });

  it('never writes "1 דקות" or "1 שעות"', () => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    expect(formatPlayTime(minutesAgo(1))).toBe('דקה אחת');
    expect(formatPlayTime(minutesAgo(60))).toBe('שעה');
    expect(formatPlayTime(minutesAgo(61))).toBe('שעה ודקה אחת');
  });
});

describe('useScreenTimeLimit', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    push.mockClear();
    useScreenTimeStore.setState({ timeLimitMinutes: 30, sessionStartMs: minutesAgo(31), extended: false });
  });

  it('locks once the limit is reached', () => {
    const { result } = renderHook(() => useScreenTimeLimit());
    expect(result.current.isTimeUp).toBe(true);
    expect(result.current.canExtend).toBe(true);
  });

  it('going home does not restart the clock, so the next game is still locked', () => {
    const first = renderHook(() => useScreenTimeLimit());
    act(() => first.result.current.finish());
    expect(push).toHaveBeenCalledWith('/');
    expect(useScreenTimeStore.getState().sessionStartMs).toBe(minutesAgo(31));
    first.unmount();

    const next = renderHook(() => useScreenTimeLimit());
    expect(next.result.current.isTimeUp).toBe(true);
  });

  it('the 5-minute extension is offered once', () => {
    const { result } = renderHook(() => useScreenTimeLimit());
    act(() => result.current.extend());
    expect(result.current.isTimeUp).toBe(false);
    expect(result.current.canExtend).toBe(false);
  });
});
