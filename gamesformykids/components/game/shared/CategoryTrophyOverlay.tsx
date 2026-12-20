'use client';

import { useEscapeKey } from '@/hooks/shared/useEscapeKey';

interface Props {
  categoryTitle: string;
  onDismiss: () => void;
}

export default function CategoryTrophyOverlay({ categoryTitle, onDismiss }: Props) {
  useEscapeKey(onDismiss, true);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 cursor-pointer"
      onClick={onDismiss}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-trophy-title"
        className="bg-linear-to-br from-yellow-300 to-amber-400 rounded-3xl p-10 text-center shadow-2xl max-w-sm mx-4 motion-safe:animate-bounce"
      >
        <div className="text-7xl mb-4" aria-hidden="true">🏆</div>
        {/* Dark text: white on yellow was unreadable (about 1.6:1). */}
        <h2 id="category-trophy-title" className="text-3xl font-black text-amber-950 mb-2">כל הכבוד!</h2>
        <p className="text-xl text-amber-950 font-bold">השלמת את כל משחקי הקטגוריה</p>
        <p className="text-lg text-amber-900 mt-1 font-semibold">{categoryTitle}</p>
        <p className="text-sm mt-4" aria-hidden="true">🥇 🌟 🎉</p>
        <button
          type="button"
          onClick={onDismiss}
          autoFocus
          className="mt-5 min-h-11 px-8 rounded-2xl bg-amber-950 text-white font-bold text-lg active:scale-95 transition-transform"
        >
          המשך
        </button>
      </div>
    </div>
  );
}
