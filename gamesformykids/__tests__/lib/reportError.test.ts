import { afterEach, describe, expect, it, vi } from 'vitest';

const { capture } = vi.hoisted(() => ({ capture: vi.fn() }));
vi.mock('@/lib/monitoring/sentryClient', () => ({ captureException: capture }));

import { reportError } from '@/lib/monitoring/reportError';

afterEach(() => { vi.unstubAllEnvs(); capture.mockClear(); });

describe('reportError', () => {
  it('sends the error in production when Sentry is set up', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('NEXT_PUBLIC_SENTRY_DSN', 'https://key@example.com/1');
    const error = new Error('boom');
    reportError(error);
    await vi.waitFor(() => expect(capture).toHaveBeenCalledWith(error));
  });

  it('does nothing without a Sentry address', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('NEXT_PUBLIC_SENTRY_DSN', '');
    reportError(new Error('boom'));
    await new Promise((r) => setTimeout(r, 20));
    expect(capture).not.toHaveBeenCalled();
  });
});
