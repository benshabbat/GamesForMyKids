'use client';
import { useLetterSlicerGame, HEARTS_MAX, type Difficulty } from './useLetterSlicerGame';
import { ArcadeMenuPanel, ArcadeResultPanel, type ArcadeTheme } from '@/components/game/shared/ArcadeResultPanel';
import LivesDisplay from '@/components/game/shared/LivesDisplay';

const THEME: ArcadeTheme = {
  bgClass: 'bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900',
  mutedClass: 'text-indigo-300',
  buttonClass: 'bg-linear-to-r from-indigo-500 to-purple-500 text-white',
};

export default function LetterSlicerClient() {
  const {
    phase, score, hearts, target, diff,
    setDiff, canvasRef, startGame, backToMenu, handlePointer,
  } = useLetterSlicerGame();

  if (phase === 'menu') {
    return (
      <ArcadeMenuPanel
        theme={THEME}
        emoji="✂️"
        title="חותך מילים"
        subtitle="הקשב למילה — חתוך את הבועה הנכונה!"
        steps={[
          { emoji: '👂', label: 'הקשיבו למילה' },
          { emoji: '🎯', label: 'לחץ על הבועה הנכונה' },
          { emoji: '❌', label: '3 טעויות = סוף המשחק' },
          { emoji: '💫', label: '\u2066+10\u2069 נקודות לכל פגיעה' },
        ]}
        startLabel="התחל! ✂️"
        onStart={() => startGame(diff)}
      >
        <p className="text-indigo-300 mb-3 font-semibold">בחר רמת קושי:</p>
        <div className="flex gap-3 mb-6">
          {(['slow', 'medium', 'fast'] as Difficulty[]).map(d => (
            <button
              key={d}
              onClick={() => setDiff(d)}
              className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${diff === d ? 'bg-indigo-500 text-white scale-110' : 'bg-white/20 text-white hover:bg-white/30'}`}
            >
              {d === 'slow' ? '🐢 איטי' : d === 'medium' ? '🚶 בינוני' : '🐇 מהיר'}
            </button>
          ))}
        </div>
      </ArcadeMenuPanel>
    );
  }

  if (phase === 'result') {
    const stars = score >= 100 ? 3 : score >= 50 ? 2 : 1;
    return (
      <ArcadeResultPanel
        theme={THEME}
        medal={stars === 3 ? '🏆' : stars === 2 ? '🥈' : '🥉'}
        title="כל הכבוד!"
        subtitle={Array.from({ length: 3 }, (_, i) => (i < stars ? '⭐' : '☆')).join('')}
        stats={[{ value: score, label: 'נקודות' }]}
        restartLabel="שחק שוב ✂️"
        onRestart={() => startGame(diff)}
        secondaryAction={{ label: 'תפריט', onClick: backToMenu }}
      />
    );
  }

  // Playing
  return (
    <div
      className="relative w-full h-[calc(100dvh-4rem)] md:h-[calc(100dvh-5rem)] bg-slate-900 overflow-hidden"
      onPointerDown={handlePointer}
      style={{ touchAction: 'none' }}
    >
      <canvas
        role="img"
        aria-label="מסך משחק חיתוך האותיות"
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none z-10">
        <LivesDisplay lives={hearts} max={HEARTS_MAX} size="text-2xl" />
        {target ? (
          <div className="bg-yellow-400/90 text-slate-900 font-bold px-4 py-1 rounded-full text-lg shadow">
            ✂️ {target}
          </div>
        ) : (
          <div className="bg-white/20 text-white px-4 py-1 rounded-full text-sm">
            מחכה...
          </div>
        )}
        <div className="bg-white/20 text-white font-bold px-3 py-1 rounded-full text-lg">
          {score}
        </div>
      </div>
    </div>
  );
}
