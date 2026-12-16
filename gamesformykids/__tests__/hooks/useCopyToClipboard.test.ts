// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCopyToClipboard } from '@/hooks/shared/ui/useCopyToClipboard';

function mockClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
}

afterEach(() => { vi.useRealTimers(); });

describe('useCopyToClipboard', () => {
  it('copies, shows copied, then resets after the delay', async () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockResolvedValue(undefined);
    mockClipboard(writeText);
    const { result } = renderHook(() => useCopyToClipboard(2000));

    let ok = false;
    await act(async () => { ok = await result.current.copy('hello'); });
    expect(ok).toBe(true);
    expect(writeText).toHaveBeenCalledWith('hello');
    expect(result.current.copied).toBe(true);

    act(() => { vi.advanceTimersByTime(2000); });
    expect(result.current.copied).toBe(false);
  });

  it('reports a refused copy without throwing or showing copied', async () => {
    mockClipboard(() => Promise.reject(new Error('denied')));
    const { result } = renderHook(() => useCopyToClipboard());

    let ok = true;
    await act(async () => { ok = await result.current.copy('x'); });
    expect(ok).toBe(false);
    expect(result.current.copied).toBe(false);
  });
});
