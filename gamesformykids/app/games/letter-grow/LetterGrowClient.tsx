'use client';
import { useLetterGrowGame, ROUNDS_PER_GAME, CATCHES_TO_EVOLVE, MAX_LIVES } from './useLetterGrowGame';
import { ArcadeMenuPanel, ArcadeResultPanel, type ArcadeTheme } from '@/components/game/shared/ArcadeResultPanel';
import { medalFor, percentOf } from '@/lib/utils/arcadeMedal';
import LivesDisplay from '@/components/game/shared/LivesDisplay';

const THEME: ArcadeTheme = {
  gradientClass: 'from-indigo-100 to-purple-200',
  buttonClass: 'from-indigo-600 to-purple-700',
  accentClass: 'text-indigo-800 dark:text-indigo-300',
  cellClass: 'bg-indigo-50',
};

export default function LetterGrowClient() {
  const {
    phase, lives, catchCount, score, roundIdx, evolveInfo, hurtFlash, goodCatches, badCatches,
    target, canvasRef, startGame, handlePointerMove,
  } = useLetterGrowGame();

  if (phase === 'menu') {
    return (
      <ArcadeMenuPanel
        theme={THEME}
        emoji="🌱"
        title="לצמוח למילה"
        subtitle="תפוס אותיות ותגדל למילה!"
        hint="זז עם העכבר / אצבע כדי להזיז את הדלי"
        steps={[{ emoji: '👁️', label: 'ראה איזו אות מחפשים' }, { emoji: '🪣', label: 'תפוס 5 אותיות' }, { emoji: '🌟', label: 'האות תצמח למילה!' }]}
        startLabel="🚀 בואו נשחק!"
        onStart={startGame}
      />
    );
  }

  if (phase === 'evolving' && evolveInfo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-indigo-950 to-purple-900 p-6 text-white" dir="rtl">
        <div className="motion-safe:animate-bounce text-8xl mb-6">{evolveInfo.emoji}</div>
        <div className="text-6xl font-bold mb-2 text-yellow-300">{evolveInfo.letter}</div>
        <div className="text-4xl mb-2">→</div>
        <div className="text-5xl font-bold text-green-300 mb-4">{evolveInfo.word}!</div>
        <p className="text-lg text-purple-200">האות {evolveInfo.letter} גדלה למילה!</p>
        <div className="mt-6 flex gap-3">
          {Array.from({ length: ROUNDS_PER_GAME }).map((_, i) => (
            <div key={i} className={`w-8 h-8 rounded-full border-2 ${i < score ? 'bg-yellow-400 border-yellow-300' : 'bg-white/10 border-white/30'}`} />
          ))}
        </div>
      </div>
    );
  }

  if (phase === 'result') {
    const pct = percentOf(goodCatches, goodCatches + badCatches);
    return (
      <ArcadeResultPanel
        theme={THEME}
        medal={medalFor(percentOf(score, ROUNDS_PER_GAME))}
        title="כל הכבוד!"
        subtitle={`גידלת ${score} מתוך ${ROUNDS_PER_GAME} מילים!`}
        stats={[
          { value: score, label: 'מילים שגדלו' },
          { value: `${pct}%`, label: 'דיוק', valueClass: 'text-green-600' },
        ]}
        onRestart={startGame}
      />
    );
  }

  // Playing
  return (
    <div className={`h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] overflow-hidden flex flex-col transition-colors ${hurtFlash ? 'bg-red-900' : 'bg-indigo-950'}`} dir="rtl">
      <div className="flex items-center justify-between px-4 py-2 bg-indigo-950/80 text-white z-10">
        <LivesDisplay lives={lives} max={MAX_LIVES} size="text-lg" />
        <div className="flex flex-col items-center">
          {target && (
            <div className="text-2xl font-bold text-yellow-300">{target.letter}</div>
          )}
          <div className="text-xs text-purple-300">תפוס {catchCount}/{CATCHES_TO_EVOLVE}</div>
        </div>
        <div className="text-sm text-purple-300">
          שלב {roundIdx + 1}/{ROUNDS_PER_GAME}
        </div>
      </div>
      <div className="h-2 bg-indigo-900">
        <div
          className="h-full bg-yellow-400 transition-all"
          style={{ width: `${(catchCount / CATCHES_TO_EVOLVE) * 100}%` }}
        />
      </div>
      <div className="relative flex-1 min-h-0">
      <canvas
        role="application"
        aria-label="משחק גידול האות — הזיזו את הסמן כדי לאסוף אותיות"
        tabIndex={0}
        ref={canvasRef}
        className="absolute inset-0 w-full h-full touch-none cursor-none"
        style={{ touchAction: 'none' }}
        onPointerMove={handlePointerMove}
      />
      </div>
    </div>
  );
}
