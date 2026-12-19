'use client';
import { useEffect } from 'react';
import { useOnlineStatus } from '@/hooks/shared/app/useOnlineStatus';

/**
 * Height of the banner below (h-8 + the safe-area padding), published on <html> while it
 * shows so bottom-pinned UI (QR button, sound toggle, championship bar, PWA banner) can
 * add it to their own `bottom` offset and sit above it.
 */
const OFFLINE_BAR_VAR = '--gfk-offline-bar-h';
const OFFLINE_BAR_HEIGHT = 'calc(2rem + env(safe-area-inset-bottom, 0px))';

export function OfflineBanner() {
  const isOnline = useOnlineStatus();

  useEffect(() => {
    if (isOnline) return;
    const root = document.documentElement;
    root.style.setProperty(OFFLINE_BAR_VAR, OFFLINE_BAR_HEIGHT);
    return () => { root.style.removeProperty(OFFLINE_BAR_VAR); };
  }, [isOnline]);

  if (isOnline) return null;

  // Bottom of the screen, so it never covers the game navigation at the top; one line high
  // (box-content h-8 = exactly OFFLINE_BAR_HEIGHT). White on amber-800 is ~7:1.
  return (
    <div
      role="alert"
      dir="rtl"
      className="fixed bottom-0 inset-x-0 z-[9999] box-content h-8 pb-[env(safe-area-inset-bottom)] px-3 flex items-center justify-center bg-amber-800 text-white text-xs sm:text-sm font-semibold shadow-[0_-2px_8px_rgba(0,0,0,0.15)]"
    >
      <span className="truncate">
        <span aria-hidden="true">📵 </span>
        אין חיבור לאינטרנט
        <span className="max-sm:hidden"> — משחקים שנטענו בעבר עדיין זמינים</span>
        <span className="sm:hidden"> · משחקים שנטענו זמינים</span>
      </span>
    </div>
  );
}
