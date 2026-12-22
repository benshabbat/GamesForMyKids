'use client';
import { useNumberSlide } from './useNumberSlide';
import NumberSlideBoard from './components/NumberSlideBoard';
import { TARGET } from './numberSlideStore';
import MenuScreen from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const GRADIENT = 'from-amber-100 to-yellow-200';
const BUTTON = 'from-amber-600 to-orange-600';

export default function NumberSlideClient() {
  const { grid, score, phase, startGame, reset, onTouchStart, onTouchEnd } = useNumberSlide();

  if (phase === 'idle') {
    return (
      <MenuScreen
        emoji="🔢"
        title="גלישת מספרים"
        description={`הגע ל-${TARGET}!`}
        titleColor="text-amber-900 dark:text-amber-200"
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        startLabel="🚀 התחל משחק"
        onStart={startGame}
      >
        <p className="bg-amber-50 dark:bg-gray-700/50 rounded-2xl p-4 text-sm text-gray-600 dark:text-gray-300">
          הזז את האריחים עם מקשי החצים או החלקה.<br />
          שני אריחים זהים מתחברים לאריח אחד כפול! הגע ל-{TARGET}!
        </p>
      </MenuScreen>
    );
  }

  if (phase === 'won' || phase === 'gameOver') {
    const won = phase === 'won';
    return (
      <GameResultCard
        emoji={won ? '🎉' : '😢'}
        title={won ? `כל הכבוד! הגעת ל-${TARGET}!` : 'אין יותר מהלכים!'}
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        score={score}
        stats={[{ value: score, label: 'ניקוד', bgClass: 'bg-amber-50', textClass: 'text-amber-700', labelClass: 'text-amber-800', countUp: true }]}
        onRestart={reset}
        restartLabel={won ? 'משחק חדש' : 'נסה שוב'}
      />
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fbbf24 100%)' }}
    >
      <h1 className="text-3xl font-bold text-amber-900 mb-1" dir="rtl">🔢 גלישת מספרים</h1>
      <p className="text-amber-700 text-sm mb-4" dir="rtl">הגע ל-{TARGET}!</p>

      {/* Score */}
      <div className="bg-white/80 rounded-2xl px-6 py-2 mb-4 shadow">
        <p className="text-center text-xs text-gray-500 font-medium" dir="rtl">ניקוד</p>
        <p className="text-center text-3xl font-bold text-amber-700">{score}</p>
      </div>

      {/* Board */}
      <NumberSlideBoard grid={grid} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} />

      {/* Controls hint */}
      <p className="text-amber-700 text-xs mt-4 text-center" dir="rtl">
        ↑↓←→ מקשי חצים • החלק על המסך
      </p>
    </div>
  );
}
