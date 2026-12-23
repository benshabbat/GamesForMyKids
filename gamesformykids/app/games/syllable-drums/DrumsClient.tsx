'use client';
import { useDrumsGame, WORDS_PER_GAME } from './useDrumsGame';
import { PERFECT_POINTS, GOOD_POINTS } from './drumsConstants';
import { ArcadeMenuPanel, ArcadeResultPanel, type ArcadeTheme } from '@/components/game/shared/ArcadeResultPanel';
import { medalFor, percentOf } from '@/lib/utils/arcadeMedal';

const THEME: ArcadeTheme = {
  gradientClass: 'from-slate-100 to-indigo-200',
  buttonClass: 'from-indigo-600 to-violet-700',
  accentClass: 'text-indigo-800 dark:text-indigo-300',
  cellClass: 'bg-indigo-50',
};

export default function DrumsClient() {
  const {
    phase, currentWord, wordIdx, score, tapFeedback, beatScores, syllables, cleanWords, maxScore,
    canvasRef, startGame, handleTap,
  } = useDrumsGame();

  if (phase === 'menu') {
    return (
      <ArcadeMenuPanel
        theme={THEME}
        emoji="🥁"
        title="תופים עבריים"
        subtitle="הקש בזמן הנכון לכל הברה!"
        hint="הקשב למילה ◉ הקש כשהעיגולים מגיעים לקו"
        steps={[{ emoji: '👂', label: 'שמע את המילה' }, { emoji: '⬇️', label: 'עיגולים יורדים' }, { emoji: '👆', label: 'הקש על הקו!' }]}
        startLabel="🎮 התחל לתפוף!"
        onStart={startGame}
      >
        <div className="flex justify-center gap-6 text-center text-sm">
          <div><div className="text-green-700 dark:text-green-400 font-bold text-lg">{PERFECT_POINTS}</div><div className="text-gray-600 dark:text-gray-300">מושלם</div></div>
          <div><div className="text-amber-700 dark:text-amber-400 font-bold text-lg">{GOOD_POINTS}</div><div className="text-gray-600 dark:text-gray-300">טוב</div></div>
          <div><div className="text-gray-500 dark:text-gray-400 font-bold text-lg">0</div><div className="text-gray-600 dark:text-gray-300">פספסת</div></div>
        </div>
      </ArcadeMenuPanel>
    );
  }

  if (phase === 'result') {
    const pct = percentOf(score, maxScore);
    return (
      <ArcadeResultPanel
        theme={THEME}
        medal={medalFor(pct, 50)}
        title="כל הכבוד, מתופף!"
        subtitle={`ניקוד סופי: ${score} נקודות`}
        stats={[
          { value: score, label: 'נקודות' },
          { value: `${cleanWords}/${WORDS_PER_GAME}`, label: 'מילים בלי פספוס', valueClass: 'text-green-600' },
        ]}
        onRestart={startGame}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col" dir="rtl">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 text-white z-10">
        <div className="text-sm text-indigo-300">מילה {wordIdx + 1}/{WORDS_PER_GAME}</div>
        <div className="text-2xl font-bold text-yellow-300">{currentWord}</div>
        <div className="text-lg font-bold text-yellow-400">{score}</div>
      </div>
      <div className="flex justify-center gap-2 px-4 py-2 bg-slate-800/50 z-10">
        {syllables.map((syl, i) => {
          const s = beatScores[i];
          return (
            <div
              key={i}
              className={`min-w-11 h-10 px-2 flex items-center justify-center rounded-lg font-bold text-lg border-2 transition-all
                ${s === 'perfect' ? 'bg-green-500 border-green-400 text-white' :
                  s === 'good' ? 'bg-yellow-500 border-yellow-400 text-white' :
                  s === 'miss' ? 'bg-gray-600 border-gray-500 text-gray-300' :
                  'bg-slate-700 border-slate-500 text-slate-300'}`}
            >
              {syl}
            </div>
          );
        })}
      </div>
      {tapFeedback && (
        <div className={`absolute top-32 left-1/2 -translate-x-1/2 z-20 px-5 py-2 rounded-full font-bold text-lg shadow-lg whitespace-nowrap
          ${tapFeedback.ok ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
          {tapFeedback.text}
        </div>
      )}
      <canvas
        role="application"
        aria-label="משחק תופי ההברות — הקישו כשהעיגול מגיע לקו הזהב"
        tabIndex={0}
        ref={canvasRef}
        className="flex-1 w-full touch-none cursor-pointer"
        onPointerDown={handleTap}
      />
      <div className="text-center py-2 text-sm text-indigo-400 bg-slate-900">
        הקש על המסך כשהעיגול מגיע לקו הזהב 🥁
      </div>
    </div>
  );
}
