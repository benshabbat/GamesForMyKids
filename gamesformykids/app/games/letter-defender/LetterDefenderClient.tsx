'use client';

import { useLetterDefender } from './useLetterDefender';
import DefenderGrid from './components/DefenderGrid';
import { START_LIVES, WAVE_DATA } from './letterDefenderConfig';
import { useLetterDefenderStore } from './letterDefenderStore';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { usePhaseGameCompletion } from '@/hooks/shared/progress/usePhaseGameCompletion';
import LivesDisplay from '@/components/game/shared/LivesDisplay';
import { countLabel } from '@/lib/utils/hebrewText';
import MenuScreen, { MenuRules } from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const GRADIENT = 'from-emerald-50 to-teal-100';
const BUTTON = 'from-emerald-600 to-teal-600';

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
      <MenuScreen
        emoji="🏰"
        title="מגן האותיות"
        description="מילים צועדות אל הטירה — רק המילה הנכונה מוזמנת!"
        titleColor="text-emerald-800 dark:text-emerald-200"
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        startLabel="🏰 התחל לשמור!"
        onStart={startGame}
      >
        <MenuRules
          accentClass="bg-emerald-50"
          items={[
            '👆 לחצו על מילה שגויה כדי לעצור אותה',
            '✅ את המילה הנכונה תנו להגיע לטירה 🏰',
            '💔 מילה שגויה שנכנסת, או לחיצה על המילה הנכונה — עולה לב',
          ]}
        />
      </MenuScreen>
    );
  }

  if (phase === 'gameOver') {
    const won = wave >= totalWaves - 1 && lives > 0;
    return (
      <GameResultCard
        emoji={won ? '🏆' : '💔'}
        title={won ? 'ניצחון!' : 'המשחק נגמר'}
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        score={score}
        stats={[
          { value: score, label: 'נקודות', bgClass: 'bg-emerald-50', textClass: 'text-emerald-600', labelClass: 'text-emerald-700', countUp: true },
          { value: `${wave + 1}/${totalWaves}`, label: 'גל', bgClass: 'bg-teal-50', textClass: 'text-teal-600', labelClass: 'text-teal-700' },
        ]}
        onRestart={restartGame}
        restartLabel="שחק שוב"
      />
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
