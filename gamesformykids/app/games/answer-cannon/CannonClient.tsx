'use client';
import { useCannonGame } from './useCannonGame';
import { ArcadeMenuPanel, ArcadeResultPanel, type ArcadeTheme } from '@/components/game/shared/ArcadeResultPanel';
import { medalFor, percentOf } from '@/lib/utils/arcadeMedal';
import LivesDisplay from '@/components/game/shared/LivesDisplay';

const THEME: ArcadeTheme = { bgClass: 'bg-linear-to-b from-blue-900 to-blue-700' };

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
          { value: `${pct}%`, label: 'דיוק', valueClass: 'text-green-400' },
        ]}
        onRestart={startGame}
      />
    );
  }

  return (
    <div className="min-h-screen bg-blue-900 flex flex-col" dir="rtl">
      <div className="flex items-center justify-between px-4 py-2 bg-blue-950/70 text-white z-10">
        <LivesDisplay lives={lives} max={MAX_LIVES} size="text-lg" />
        <div className="text-lg font-bold bg-yellow-400/20 px-3 py-1 rounded-lg text-yellow-300">
          🎯 {score}
        </div>
      </div>
      <div className="bg-white/10 text-white text-center py-3 px-4 text-xl font-bold z-10 min-h-[56px] flex items-center justify-center">
        {displayQuestion}
      </div>
      {feedback && (
        <div className={`absolute top-32 left-1/2 -translate-x-1/2 z-20 px-5 py-2 rounded-full text-white font-bold text-lg shadow-lg ${feedback.ok ? 'bg-green-500' : 'bg-red-500'}`}>
          {feedback.text}
        </div>
      )}
      <div className="text-center text-blue-300 text-xs py-1 z-10">
        לחץ, גרור וכוון — שחרר כדי לירות
      </div>
      <canvas
        role="application"
        aria-label="תותח התשובות — כוונו וירו לעבר התשובה הנכונה"
        tabIndex={0}
        ref={canvasRef}
        className="flex-1 w-full touch-none cursor-crosshair"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      />
    </div>
  );
}
