'use client';

import { formatPlayTime, useScreenTimeLimit } from '@/hooks/shared/app/useScreenTimeLimit';

export default function ScreenTimeOverlay() {
  const { isTimeUp, sessionStartMs, canExtend, extend, finish } = useScreenTimeLimit();

  if (!isTimeUp) return null;

  const elapsedDisplay = formatPlayTime(sessionStartMs);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="screen-time-title"
    >
      <div className="bg-white rounded-3xl shadow-2xl p-8 text-center max-w-sm w-full mx-4">
        <div className="text-6xl mb-4 motion-safe:animate-bounce">🕐</div>
        <h2 id="screen-time-title" className="text-2xl font-black text-gray-800 mb-2">הזמן הסתיים!</h2>
        <p className="text-lg text-gray-600 mb-1">
          שיחקת <span className="font-bold text-purple-600">{elapsedDisplay}</span> היום
        </p>
        <p className="text-base text-gray-600 mb-6">כל הכבוד על המשחק! נמשיך מחר 🌙</p>

        <div className="flex flex-col gap-3">
          <button
            onClick={finish}
            className="w-full py-4 rounded-2xl bg-linear-to-l from-purple-500 to-indigo-600 text-white font-bold text-lg hover:opacity-90 active:scale-95 transition-[transform,opacity]"
          >
            🏠 לדף הבית
          </button>

          {canExtend && (
            <button
              onClick={extend}
              className="w-full py-3 rounded-2xl border-2 border-purple-200 text-purple-600 font-semibold hover:bg-purple-50 active:scale-95 transition-[transform,background-color]"
            >
              ⏱️ עוד 5 דקות
            </button>
          )}
        </div>
        <p className="mt-4 text-xs text-gray-600">הורים יכולים לשנות את מגבלת הזמן בהגדרות.</p>
      </div>
    </div>
  );
}
