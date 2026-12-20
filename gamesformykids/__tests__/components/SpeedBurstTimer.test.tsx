// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import SpeedBurstTimer from '@/components/game/shared/SpeedBurstTimer';
import { useSpeedBurstStore } from '@/lib/stores/speedBurstStore';

beforeEach(() => {
  vi.useFakeTimers();
  useSpeedBurstStore.setState({ enabled: true, runId: 0 });
});

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

describe('SpeedBurstTimer', () => {
  it('"שחק שוב" starts a fresh 60-second round and keeps speed mode on', () => {
    render(<SpeedBurstTimer gameType="animals" />);
    expect(screen.getByRole('timer').textContent).toContain('60');

    act(() => { vi.advanceTimersByTime(60_000); });
    expect(screen.queryByRole('timer')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /שחק שוב/ }));

    expect(useSpeedBurstStore.getState().enabled).toBe(true);
    expect(screen.queryByRole('button', { name: /שחק שוב/ })).toBeNull();
    expect(screen.getByRole('timer').textContent).toContain('60');

    act(() => { vi.advanceTimersByTime(1_000); });
    expect(screen.getByRole('timer').textContent).toContain('59');
  });
});
