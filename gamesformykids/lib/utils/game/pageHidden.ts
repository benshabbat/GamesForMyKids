/**
 * True while the page is in a background tab or the app is minimised. Browsers keep firing
 * intervals there (throttled to about once a second), so a countdown that ticks on would drain
 * lives or time while the child is away. Game timers skip their tick while this is true.
 */
export function isPageHidden(): boolean {
  return typeof document !== 'undefined' && document.hidden;
}
