'use client';
import { useSpeedBurst } from '@/hooks/shared/game-modes/useSpeedBurst';
import { useSpeedBurstStore } from '@/lib/stores/speedBurstStore';
import { countLabel } from '@/lib/utils/hebrewText';

interface Props {
  gameType: string;
}

export default function SpeedBurstTimer({ gameType }: Props) {
  // "שחק שוב" bumps runId: remounting the round restarts its countdown and score baseline.
  const runId = useSpeedBurstStore((s) => s.runId);
  return <SpeedBurstRound key={runId} gameType={gameType} />;
}

function SpeedBurstRound({ gameType }: Props) {
  const { timeLeft, done, personalBest, correct, total, pct, barColor, handleRestart, handleFinish } = useSpeedBurst(gameType);

  return (
    <>
      {/* Timer bar — fixed just below the game navigation (top-4 + its buttons, the band
          app/games/layout.tsx reserves with pt-16 / md:pt-20), so the nav never hides it.
          UltimateGamePage pads the game by the bar's height while speed mode is on. */}
      {!done && (
        <div className="fixed top-16 md:top-20 inset-x-0 z-40 px-2 sm:px-4 pointer-events-none">
          <div
            role="timer"
            aria-label={timeLeft === 1 ? 'נותרה שנייה אחת' : `נותרו ${timeLeft} שניות`}
            className="max-w-5xl mx-auto flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 text-white text-sm font-bold shadow-md"
          >
            <span>⚡</span>
            <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${barColor}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className={`tabular-nums w-6 text-center ${timeLeft <= 10 ? 'text-red-400 motion-safe:animate-pulse' : ''}`}>
              {timeLeft}
            </span>
          </div>
        </div>
      )}

      {/* Result overlay */}
      {done && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" dir="rtl">
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center max-w-sm w-full mx-4">
            <div className="text-5xl mb-3">⚡</div>
            <h2 className="text-2xl font-black text-gray-800 mb-2">הזמן נגמר!</h2>
            <p className="text-lg text-gray-600 mb-4">
              ענית נכון על{' '}
              <span className="font-black text-green-600 text-2xl">{correct}</span>
              {total > 0 && <span className="text-gray-500 text-base"> מתוך {total}</span>}
              {' '}שאלות ב-60 שניות
            </p>

            {correct > 0 && (
              <div className="mb-4 px-4 py-2 rounded-2xl bg-linear-to-l from-yellow-400 to-amber-500 text-white font-black text-base shadow-md">
                {correct === personalBest && correct > 0 ? '🏆 שיא מהירות חדש!' : `שיאך: ${countLabel(personalBest, { one: 'שאלה אחת', many: 'שאלות' })}`}
              </div>
            )}

            <p className="text-sm text-gray-400 mb-6">
              {correct > 0 ? `${countLabel(correct, { one: 'תשובה נכונה אחת', many: 'תשובות נכונות' })} לדקה` : 'נסה שוב — אתה יכול!'}
            </p>

            <button
              onClick={handleRestart}
              className="w-full py-4 rounded-2xl bg-linear-to-l from-purple-500 to-indigo-600 text-white font-bold text-lg hover:opacity-90 active:scale-95 transition-[transform,opacity]"
            >
              🔄 שחק שוב
            </button>
            <button
              onClick={handleFinish}
              className="w-full mt-3 py-3 min-h-11 rounded-2xl border-2 border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition-colors"
            >
              🏁 סיום משחק
            </button>
          </div>
        </div>
      )}
    </>
  );
}
