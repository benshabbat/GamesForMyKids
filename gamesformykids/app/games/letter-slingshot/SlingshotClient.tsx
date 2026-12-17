'use client';
import { useSlingshotGame } from './useSlingshotGame';
import { LEVELS_PER_GAME } from './slingshotLevels';
import { ArcadeMenuPanel, ArcadeResultPanel, type ArcadeTheme } from '@/components/game/shared/ArcadeResultPanel';
import { medalFor, percentOf } from '@/lib/utils/arcadeMedal';

const THEME: ArcadeTheme = {
  bgClass: 'bg-linear-to-b from-blue-200 to-blue-400',
  textClass: 'text-blue-900',
  mutedClass: 'text-blue-800',
  cardClass: 'bg-white/30',
  buttonClass: 'bg-purple-600 hover:bg-purple-500 text-white',
};

export default function SlingshotClient() {
  const {
    phase, score, levelIdx, feedbackText, feedbackOk, currentLevel,
    canvasRef, startGame, handlePointerDown, handlePointerMove, handlePointerUp, handlePointerCancel,
  } = useSlingshotGame();

  if (phase === 'menu') {
    return (
      <ArcadeMenuPanel
        theme={THEME}
        emoji="🎯"
        title="קלע אותיות"
        subtitle="קלע לקופסה עם המילה הנכונה!"
        hint="גרור את הכדור אחורה ושחרר לכיוון המילה שמתחילה באות"
        steps={[{ emoji: '👀', label: 'ראה את האות על הכדור' }, { emoji: '🎯', label: 'גרור ושחרר' }, { emoji: '🏆', label: 'פגע במילה הנכונה' }]}
        startLabel="🚀 יאללה, נשגר!"
        onStart={startGame}
      />
    );
  }

  if (phase === 'result') {
    const maxScore = LEVELS_PER_GAME * 10;
    const pct = percentOf(score, maxScore);
    return (
      <ArcadeResultPanel
        theme={THEME}
        medal={medalFor(pct, 50)}
        title="כל הכבוד, קלעי!"
        subtitle={`ניקוד: ${score} מתוך ${maxScore}`}
        stats={[
          { value: score, label: 'נקודות', valueClass: 'text-blue-900' },
          { value: `${pct}%`, label: 'דיוק', valueClass: 'text-blue-900' },
        ]}
        onRestart={startGame}
      />
    );
  }

  return (
    <div className="min-h-screen bg-blue-300 flex flex-col" dir="rtl">
      <div className="flex items-center justify-between px-4 py-2 bg-blue-900/80 text-white z-10">
        <div className="text-sm text-blue-200">שלב {levelIdx + 1}/{LEVELS_PER_GAME}</div>
        <div className="flex items-center gap-3">
          {currentLevel && (
            <div className="text-3xl font-bold text-yellow-300 bg-purple-700 rounded-full w-12 h-12 flex items-center justify-center">
              {currentLevel.letter}
            </div>
          )}
          <div className="text-sm text-blue-200">מצא מילה שמתחילה ב...</div>
        </div>
        <div className="text-lg font-bold text-yellow-300">{score} 🎯</div>
      </div>
      {(phase === 'feedback') && (
        <div className={`absolute top-16 left-1/2 -translate-x-1/2 z-20 px-5 py-2 rounded-full font-bold text-lg shadow-lg whitespace-nowrap
          ${feedbackOk ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
          {feedbackText}
        </div>
      )}
      <canvas
        role="application"
        aria-label="רוגטקת אותיות — גררו כדי לכוון ולשגר"
        tabIndex={0}
        ref={canvasRef}
        className="flex-1 w-full touch-none"
        style={{ cursor: phase === 'aiming' ? 'crosshair' : 'default' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      />
      {phase === 'aiming' && (
        <div className="text-center py-2 text-sm text-blue-900 bg-blue-200">
          גרור את הכדור הסגול אחורה ושחרר 🎯
        </div>
      )}
    </div>
  );
}
