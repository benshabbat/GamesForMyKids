// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useAdminAction } from '@/app/admin/hooks/useAdminAction';
import { useSearchFilter } from '@/app/admin/hooks/useSearchFilter';

describe('useSearchFilter', () => {
  const rows = [{ name: 'Dana' }, { name: 'Yoav' }, { name: 'dani' }];
  const matches = (r: { name: string }, term: string) => r.name.toLowerCase().includes(term);

  it('returns everything for an empty or blank search', () => {
    const { result } = renderHook(() => useSearchFilter(rows, matches));
    expect(result.current.filtered).toBe(rows);
    act(() => result.current.setSearch('   '));
    expect(result.current.filtered).toBe(rows);
  });

  it('passes a trimmed, lower-cased term to the matcher', () => {
    const { result } = renderHook(() => useSearchFilter(rows, matches));
    act(() => result.current.setSearch('  DAN '));
    expect(result.current.filtered.map((r) => r.name)).toEqual(['Dana', 'dani']);
  });
});

describe('useAdminAction', () => {
  it('marks only the acting row busy and runs onSuccess', async () => {
    let resolve!: (v: { success: boolean }) => void;
    const action = () => new Promise<{ success: boolean }>((r) => { resolve = r; });
    const onSuccess = vi.fn();
    const { result } = renderHook(() => useAdminAction());

    act(() => result.current.run(action, { rowId: 'a', onSuccess }));
    expect(result.current.isRowBusy('a')).toBe(true);
    expect(result.current.isRowBusy('b')).toBe(false);

    await act(async () => { resolve({ success: true }); });
    await waitFor(() => expect(result.current.isRowBusy('a')).toBe(false));
    expect(onSuccess).toHaveBeenCalledOnce();
    expect(result.current.error).toBeNull();
  });

  it('surfaces the failure message, or a default one', async () => {
    const { result } = renderHook(() => useAdminAction());

    await act(async () => { result.current.run(() => Promise.resolve({ success: false, error: 'אין הרשאה' })); });
    await waitFor(() => expect(result.current.error).toBe('אין הרשאה'));

    await act(async () => { result.current.run(() => Promise.resolve({ success: false })); });
    await waitFor(() => expect(result.current.error).toBe('משהו השתבש'));
  });
});
