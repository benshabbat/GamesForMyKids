'use client';
import { useIsraelMap } from './useIsraelMap';
import { LOCATIONS } from './data/locations';
import IsraelSVG from './components/IsraelSVG';
import GameResultCard from '@/components/game/shared/GameResultCard';
import MenuScreen, { MENU_LOOKS, MenuOptions } from '@/components/game/shared/MenuScreen';
import { speakHebrew } from '@/lib/utils/speech/enhancedSpeechUtils';

const QUESTIONS_PER_GAME = 10;

const LEVELS = [
  { level: 1, label: '🏙️ ערים', buttonClass: 'from-blue-600 to-blue-700' },
  { level: 2, label: '🌊 טבע ואזורים', buttonClass: 'from-teal-600 to-teal-700' },
] as const;

export default function IsraelMapClient() {
  const { phase, current, foundIds, score, total, lastResult, feedback, startGame, handleTap, resetGame } = useIsraelMap();

  if (phase === 'menu') {
    return (
      <MenuScreen
        emoji="🗺️"
        title="מפת ישראל"
        description="לחץ על המקום הנכון במפה!"
        gradientClass="from-blue-100 to-teal-100"
        titleColor="text-blue-900 dark:text-blue-200"
      >
        <MenuOptions
          items={LEVELS}
          onSelect={(l) => startGame(l.level)}
          className="flex flex-col gap-3"
          itemClassName={(l) => `${MENU_LOOKS.card.button} ${l.buttonClass}`}
          renderItem={(l) => l.label}
          getKey={(l) => l.level}
        />
      </MenuScreen>
    );
  }

  if (phase === 'result') {
    const pct = Math.round((score / QUESTIONS_PER_GAME) * 100);
    return (
      <GameResultCard
        emoji="🗺️"
        title="סיימת את מסע ישראל!"
        gradientClass="from-blue-100 to-teal-100"
        buttonClass="from-blue-600 to-teal-600"
        onRestart={resetGame}
        restartLabel="שחק שוב"
        score={score}
        scorePercent={pct}
      >
        <p className="text-center text-blue-700 dark:text-blue-300 font-medium">
          מצאת {score} מתוך {QUESTIONS_PER_GAME} מקומות בניסיון הראשון!
        </p>
      </GameResultCard>
    );
  }

  const progressPct = Math.round((total / QUESTIONS_PER_GAME) * 100);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-teal-50 flex flex-col items-center p-3">
      {/* Header */}
      <div className="w-full max-w-md flex items-center justify-between mb-3">
        <button onClick={resetGame} className="text-blue-500 text-2xl">←</button>
        <div className="text-center">
          <div className="text-lg font-bold text-blue-900">
            {current ? `🎯 לחץ על: ${current.name} ${current.emoji}` : '...'}
          </div>
          <div className="text-sm text-blue-600">{score} נכון מתוך {total} | {QUESTIONS_PER_GAME - total} נשארו</div>
        </div>
        <div className="w-8" />
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-md bg-gray-200 rounded-full h-2 mb-3">
        <div
          className="bg-blue-500 h-2 rounded-full transition-[width]"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Map */}
      <div className="w-full max-w-md relative">
        <IsraelSVG
          current={current}
          foundIds={foundIds}
          allLocations={LOCATIONS}
          onTap={handleTap}
          lastResult={lastResult}
        />

        {/* Feedback overlay */}
        {feedback === 'correct' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-green-500 text-white text-4xl font-bold py-4 px-8 rounded-2xl shadow-xl animate-bounce">
              ✅ נכון!
            </div>
          </div>
        )}
        {feedback === 'wrong' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-red-500 text-white text-2xl font-bold py-3 px-6 rounded-2xl shadow-xl">
              ❌ נסה שוב
            </div>
          </div>
        )}
      </div>

      {/* Repeat TTS button — hidden (space kept) while the fact about a found place is read,
          so a tap can't cut it off and announce a place that's already done. */}
      {current && phase === 'playing' && (
        <button
          disabled={feedback === 'correct'}
          onClick={() => speakHebrew(`לְחַץ עַל ${current.nameNikud}`, { interrupt: true })}
          className="mt-4 bg-white border-2 border-blue-400 text-blue-700 px-6 py-2 rounded-xl font-medium hover:bg-blue-50 transition-colors disabled:invisible"
        >
          🔊 שמע שוב
        </button>
      )}
    </div>
  );
}
