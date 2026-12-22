'use client';
import { useCannonGame } from './useCannonGame';
import { ArcadeMenuPanel, ArcadeResultPanel, type ArcadeTheme } from '@/components/game/shared/ArcadeResultPanel';
import { medalFor, percentOf } from '@/lib/utils/arcadeMedal';
import { QuestionHudBar, QuestionStrip } from '@/components/game/shared/QuestionHud';

const THEME: ArcadeTheme = {
  gradientClass: 'from-blue-100 to-indigo-200',
  buttonClass: 'from-blue-600 to-indigo-700',
  accentClass: 'text-blue-800 dark:text-blue-300',
  cellClass: 'bg-blue-50',
};

export default function CannonClient() {
  const {
    phase, score, shots, lives, displayQuestion, feedback,
    canvasRef, startGame, handlePointerDown, handlePointerMove, handlePointerUp,
    MAX_LIVES,
  } = useCannonGame();

  if (phase === 'menu') {
    return (
      <ArcadeMenuPanel
        theme={THEME}
        emoji="🎯"
        title="תותחן תשובות"
        subtitle="כוון את התותח — ירה על התשובה הנכונה!"
        hint="לחץ וגרור לכיוון, שחרר כדי לירות"
        steps={[{ emoji: '🎯', label: 'כוון' }, { emoji: '💥', label: 'ירה' }, { emoji: '🏆', label: 'נצח' }]}
        startLabel="🎮 בואו נשחק!"
        onStart={startGame}
      />
    );
  }

  if (phase === 'result') {
    const pct = percentOf(score, shots);
    return (
      <ArcadeResultPanel
        theme={THEME}
        medal={medalFor(pct)}
        title="כל הכבוד!"
        subtitle={`פגעת ב־${score} מטרות!`}
        stats={[
          { value: score, label: 'פגיעות' },
          { value: `${pct}%`, label: 'דיוק', valueClass: 'text-green-600' },
        ]}
        onRestart={startGame}
      />
    );
  }

  return (
    <div className="h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] overflow-hidden bg-blue-900 flex flex-col" dir="rtl">
      <QuestionHudBar lives={lives} maxLives={MAX_LIVES} scoreEmoji="🎯" score={score} />
      <QuestionStrip>{displayQuestion}</QuestionStrip>
      {feedback && (
        <div className={`absolute top-32 left-1/2 -translate-x-1/2 z-20 px-5 py-2 rounded-full text-white font-bold text-lg shadow-lg ${feedback.ok ? 'bg-green-500' : 'bg-red-500'}`}>
          {feedback.text}
        </div>
      )}
      <div className="text-center text-blue-300 text-xs py-1 z-10">
        לחץ, גרור וכוון — שחרר כדי לירות
      </div>
      <div className="relative flex-1 min-h-0">
<canvas
        role="application"
        aria-label="תותח התשובות — כוונו וירו לעבר התשובה הנכונה"
        tabIndex={0}
        ref={canvasRef}
        className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      />
</div>
    </div>
  );
}
