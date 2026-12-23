/**
 * Reports an error caught by an error screen. Sentry is loaded here, on the first error, so
 * the pages themselves don't carry it (it is a sizeable part of a game page's JavaScript).
 */
export function reportError(error: unknown): void {
  if (!process.env.NEXT_PUBLIC_SENTRY_DSN || process.env.NODE_ENV !== 'production') return;
  void import('./sentryClient')
    .then(({ captureException }) => captureException(error))
    .catch(() => { /* offline: the child still sees the error screen */ });
}
