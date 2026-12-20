'use client';

import { useSoundToggle } from '@/hooks/shared/audio/useSoundToggle';

const VARIANT_CLASSES = {
  // Hidden while a game's top navigation is on screen (it carries the inline
  // toggle), so the floating button never covers part of the play area. Lifts above
  // the offline banner / championship bar while they show (their heights are
  // published as these variables by OfflineBanner and ChampionshipOverlay).
  floating:
    'fixed bottom-[calc(1rem_+_var(--gfk-offline-bar-h,0px)_+_var(--gfk-champ-bar-h,0px))] inset-s-4 z-50 min-h-11 min-w-11 rounded-full bg-white/90 dark:bg-gray-800/90 shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 backdrop-blur-sm [body[data-game-nav]_&]:hidden',
  // Sized like the other buttons in UniversalGameNavigation.
  inline:
    'py-2 px-3 md:py-3 md:px-4 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-lg border-2 border-gray-200 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-700 backdrop-blur-sm',
} as const;

interface SoundToggleButtonProps {
  variant?: keyof typeof VARIANT_CLASSES;
}

export default function SoundToggleButton({ variant = 'floating' }: SoundToggleButtonProps) {
  const { mounted, muted, toggle } = useSoundToggle();

  if (!mounted) return null;

  return (
    <button
      onClick={toggle}
      aria-label={muted ? 'הפעל קול' : 'השתק'}
      title={muted ? 'הפעל קול' : 'השתק'}
      className={`flex items-center justify-center transition-colors ${VARIANT_CLASSES[variant]}`}
    >
      {muted ? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gray-400" aria-hidden>
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-600" aria-hidden>
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        </svg>
      )}
    </button>
  );
}
