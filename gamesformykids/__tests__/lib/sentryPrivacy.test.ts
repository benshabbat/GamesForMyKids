import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SENTRY_DATA_COLLECTION } from '@/lib/monitoring/dataCollection';

describe('error reports about a child’s visit', () => {
  it.each(['sentry.server.config.ts', 'sentry.edge.config.ts', 'lib/monitoring/sentryClient.ts'])(
    '%s uses the shared privacy settings', (file) => {
      expect(readFileSync(file, 'utf8')).toContain('dataCollection: SENTRY_DATA_COLLECTION');
    });

  it('carry no IP address, cookies, request bodies or variables', () => {
    expect(SENTRY_DATA_COLLECTION).toMatchObject({
      userInfo: false, cookies: false, httpBodies: [], urlQueryParams: false, stackFrameVariables: false,
    });
  });
});
