'use client';

import { useLetterDefender } from './useLetterDefender';
import DefenderGrid from './components/DefenderGrid';
import { START_LIVES, WAVE_DATA } from './letterDefenderConfig';
import { useLetterDefenderStore } from './letterDefenderStore';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import LivesDisplay from '@/components/game/shared/LivesDisplay';
import { countLabel } from '@/lib/utils/hebrewText';

export default function LetterDefenderClient() {
  const {
    phase, wave, lives, score, enemies, targetWord, feedback,
    enemiesToSpawn, startGame, restartGame, tapEnemy,
  } = useLetterDefender();

  const totalWaves = WAVE_DATA.length;

  const { saveGameResultRef } = useGameCompletion('letter-defender');
  usePhaseGameCompletion(
    phase, saveGameResultRef,
    () => {
      const s = useLetterDefenderStore.getState();
      return { score: s.score, level: s.wave + 1 };
    },
    ['gameOver'],
  );

  if (phase === 'idle') {
    return (
      <div className="min-h-screen bg-linear-to-br from-emerald-50 to-teal-100 flex flex-col items-center justify-center p-6" dir="rtl">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center">
          <div className="text-6xl mb-4">🏰</div>
          <h1 className="text-2xl font-black text-emerald-800 mb-2">מגן האותיות</h1>
          <p className="text-gray-600 text-sm mb-6">מילים צועדות אל הטירה — רק המילה הנכונה מוזמנת!</p>
          <div className="text-sm text-gray-500 mb-6 space-y-1 text-right">
            <p>👆 לחצו על מילה שגויה כדי לעצור אותה</p>
            <p>✅ את המילה הנכונה תנו להגיע לטירה 🏰</p>
            <p>💔 מילה שגויה שנכנסת, או לחיצה על המילה הנכונה — עולה לב</p>
          </div>
          <button
            onClick={startGame}
            className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xl active:scale-95 transition-[transform,background-color]"
          >
            🏰 התחל לשמור!
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'gameOver') {
    const won = wave >= totalWaves - 1 && lives > 0;
    return (
      <div className="min-h-screen bg-linear-to-br from-emerald-50 to-teal-100 flex flex-col items-center justify-center p-6" dir="rtl">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center">
          <div className="text-7xl mb-4">{won ? '🏆' : '💔'}</div>
          <h2 className="text-2xl font-black text-emerald-800 mb-2">
            {won ? 'ניצחון!' : 'המשחק נגמר'}
          </h2>
          <p className="text-gray-600 mb-2">גל: {wave + 1} / {totalWaves}</p>
          <div className="text-4xl font-black text-emerald-600 mb-1">{score}</div>
          <p className="text-gray-400 mb-6">נקודות</p>
          <button
            onClick={restartGame}
            className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg active:scale-95 transition-[transform,background-color]"
          >
            שחק שוב
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50 to-teal-100 flex flex-col items-center p-3" dir="rtl">
      {/* HUD */}
      <div className="w-full max-w-2xl flex items-center justify-between mb-3 px-1">
        <LivesDisplay lives={lives} max={START_LIVES} size="text-lg" />
        <div className="text-center">
          <div className="text-xs text-emerald-600 font-semibold">גל {wave + 1} / {totalWaves}</div>
          <div className="text-sm font-black text-emerald-800">המילה הנכונה: <span className="text-emerald-600 text-lg">{targetWord}</span></div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-400">ניקוד</div>
          <div className="text-xl font-black text-emerald-700">{score}</div>
        </div>
      </div>

      {/* Grid */}
      <div className="w-full max-w-135 flex justify-center">
        <DefenderGrid enemies={enemies} onTap={tapEnemy} />
      </div>

      {/* Feedback / wave status — fixed height so the board does not jump */}
      <div className="mt-3 h-7 text-center font-bold" role="status" aria-live="polite">
        {feedback ? (
          <span className={feedback.ok ? 'text-emerald-700' : 'text-red-600'}>{feedback.text}</span>
        ) : (
          <span className="text-sm font-normal text-gray-500">
            {enemiesToSpawn.length > 0
              ? `עוד ${countLabel(enemiesToSpawn.length, { one: 'מילה אחת', many: 'מילים' })} בדרך`
              : enemies.some(e => !e.outcome)
                ? 'עצרו רק את המילים השגויות!'
                : '⏳ מתחיל הגל הבא...'}
          </span>
        )}
      </div>

      <p className="mt-1 text-xs text-gray-400">לחצו על מילה שגויה כדי לעצור אותה</p>
    </div>
  );
}
