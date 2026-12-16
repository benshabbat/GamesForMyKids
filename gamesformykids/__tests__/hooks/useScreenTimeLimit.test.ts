import { describe, it, expect, vi, afterEach } from 'vitest';
import { formatPlayTime } from '@/hooks/shared/app/useScreenTimeLimit';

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
    expect(formatPlayTime(minutesAgo(120))).toBe('2 שעות');
    expect(formatPlayTime(minutesAgo(125))).toBe('2 שעות ו-5 דקות');
  });
});
