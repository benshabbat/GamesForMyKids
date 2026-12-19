/**
 * Runs in the browser before the app hydrates (Next.js 16 / Turbopack reads
 * this file; the old `sentry.client.config.ts` is never bundled by Turbopack,
 * so browser errors were not being reported at all).
 *
 * Sentry is loaded once the page is idle, in its own chunk, so it adds
 * nothing to first-load JavaScript. Errors thrown before it loads are not
 * reported — an acceptable trade for a kids' site where load speed matters.
 */
if (process.env.NEXT_PUBLIC_SENTRY_DSN && process.env.NODE_ENV === 'production') {
  const load = () => { void import('./lib/monitoring/sentryClient'); };
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(load, { timeout: 5000 });
  } else {
    setTimeout(load, 3000);
  }
}
