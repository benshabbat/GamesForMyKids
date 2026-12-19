// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, act } from '@testing-library/react';

const state = vi.hoisted(() => ({ hasCookie: false }));
const getSession = vi.fn();
const onAuthStateChange = vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } }));
const loadSupabase = vi.fn(async () => ({ auth: { getSession, onAuthStateChange } }));

vi.mock('@/lib/supabase/config', () => ({
  isSupabaseConfigured: true,
  loadSupabase: () => loadSupabase(),
  hasSupabaseSessionCookie: () => state.hasCookie,
}));

import { AuthProvider } from '@/lib/providers/AuthProvider';
import { useAuthStore } from '@/lib/stores/authStore';

describe('AuthProvider loads Supabase on demand', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    loadSupabase.mockClear();
    getSession.mockReset();
    useAuthStore.getState().reset();
    // jsdom has no requestIdleCallback: the provider falls back to a 2s timer.
    vi.stubGlobal('requestIdleCallback', undefined);
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it('settles a visitor without a session cookie at once and loads the client later', async () => {
    state.hasCookie = false;
    localStorage.setItem('guestMode', 'true');
    getSession.mockResolvedValue({ data: { session: null } });

    render(<AuthProvider><div /></AuthProvider>);
    expect(useAuthStore.getState()).toMatchObject({ loading: false, user: null, isGuest: true });
    expect(loadSupabase).not.toHaveBeenCalled();

    await act(async () => { await vi.advanceTimersByTimeAsync(2100); });
    expect(loadSupabase).toHaveBeenCalledTimes(1);
    expect(onAuthStateChange).toHaveBeenCalled();
  });

  it('loads the client straight away when there is a session cookie, and applies the session', async () => {
    state.hasCookie = true;
    const user = { id: 'u1' };
    getSession.mockResolvedValue({ data: { session: { user } } });

    render(<AuthProvider><div /></AuthProvider>);
    expect(useAuthStore.getState().loading).toBe(true);

    await act(async () => { await vi.advanceTimersByTimeAsync(0); });
    expect(loadSupabase).toHaveBeenCalledTimes(1);
    expect(useAuthStore.getState()).toMatchObject({ loading: false, user, isGuest: false });
  });
});
