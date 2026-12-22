'use client';
import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useNumberMergeStore, type Difficulty } from './numberMergeStore';
import { createPhaseGameHook } from '@/hooks/shared/progress/createPhaseGameHook';
import MenuScreen, { MenuOptions, MenuRules } from '@/components/game/shared/MenuScreen';
import GameResultCard, { scoreBestStats } from '@/components/game/shared/GameResultCard';

const MergeCanvas = dynamic(() => import('./components/MergeCanvas'), { ssr: false });

const DIFFICULTY_LABELS: Record<Difficulty, { label: string; desc: string; emoji: string; color: string }> = {
  easy:   { label: 'קל',    desc: 'הגע ל-200',  emoji: '⭐',  color: 'bg-green-700 hover:bg-green-800 text-white' },
  medium: { label: 'בינוני', desc: 'הגע ל-500',  emoji: '⭐⭐', color: 'bg-yellow-400 hover:bg-yellow-500 text-gray-900' },
  hard:   { label: 'קשה',   desc: 'הגע ל-1000', emoji: '⭐⭐⭐', color: 'bg-red-600 hover:bg-red-700 text-white' },
};

const DIFFICULTIES = Object.keys(DIFFICULTY_LABELS) as Difficulty[];

const DIFFICULTY_LEVEL: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };

const GRADIENT = 'from-orange-100 to-yellow-200';
const BUTTON = 'from-orange-400 to-amber-500';

// Saves the score once per game, on playing → result (target reached or board full).
const useNumberMergeGame = createPhaseGameHook(
  useNumberMergeStore,
  'number-merge',
  (s) => ({ score: s.score, level: DIFFICULTY_LEVEL[s.difficulty] }),
  ['result'],
);

export default function NumberMergeClient() {
  const { phase, score, targetScore, highScore, difficulty, gameOver, mergeFlash, startGame, restart, clearMergeFlash } = useNumberMergeGame();

  // Hide each "+points" flash 800ms after it appears. (Scheduling this during render added a new
  // timer on every re-render, and an older timer could hide a newer flash early.)
  const flashId = mergeFlash?.id;
  useEffect(() => {
    if (flashId === undefined) return;
    const id = setTimeout(clearMergeFlash, 800);
    return () => clearTimeout(id);
  }, [flashId, clearMergeFlash]);

  if (phase === 'menu') {
    return (
      <MenuScreen
        emoji="🔢"
        title="מיזוג מספרים"
        description="שחרר מספרים ומזג זוגות!"
        titleColor="text-orange-800 dark:text-orange-200"
        gradientClass={GRADIENT}
        best={highScore}
      >
        <p className="text-sm font-bold text-gray-600 dark:text-gray-300 mb-2">בחר רמת קושי</p>
        <MenuOptions
          items={DIFFICULTIES}
          onSelect={(d) => startGame(d)}
          className="flex flex-col gap-3 mb-4"
          itemClassName={(d) => `${DIFFICULTY_LABELS[d].color} rounded-xl py-3 px-4 font-bold text-lg active:scale-95 transition-all flex items-center justify-between`}
          renderItem={(d) => (
            <>
              <span>{DIFFICULTY_LABELS[d].emoji} {DIFFICULTY_LABELS[d].label}</span>
              <span className="text-sm">{DIFFICULTY_LABELS[d].desc}</span>
            </>
          )}
        />
        <MenuRules
          accentClass="bg-orange-50"
          items={[
            '👆 לחץ על הלוח במקום שבו המספר ייפול',
            '🔢 שני מספרים זהים שנוגעים — מתמזגים!',
          ]}
        />
      </MenuScreen>
    );
  }

  if (phase === 'result') {
    return (
      <GameResultCard
        emoji={gameOver ? '💥' : '🎉'}
        title={gameOver ? 'המשחק נגמר!' : 'כל הכבוד!'}
        subtitle={gameOver ? undefined : `🎯 הגעת ל-${targetScore}!`}
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        stats={scoreBestStats(score, highScore, {
          label: 'הניקוד שלך', bgClass: 'bg-orange-50', textClass: 'text-orange-500', labelClass: 'text-orange-600', countUp: true,
        })}
        score={score}
        best={highScore}
        onRestart={() => startGame(difficulty)}
        restartLabel="🔄 שחק שוב"
        secondaryAction={{ label: '🏠 תפריט ראשי', onClick: restart }}
      />
    );
  }

  // Playing
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-yellow-200 flex flex-col items-center p-3 gap-3" dir="rtl">
      {/* Header */}
      <div className="w-full max-w-xs flex items-center justify-between">
        <div className="bg-white rounded-xl px-4 py-2 shadow text-center min-w-[90px]">
          <p className="text-xs text-gray-500">ניקוד</p>
          <p className="text-xl font-bold text-orange-500">{score}</p>
        </div>

        <div className="text-center">
          <p className="text-2xl font-bold text-orange-800">🔢 מיזוג</p>
        </div>

        <div className="bg-white rounded-xl px-4 py-2 shadow text-center min-w-[90px]">
          <p className="text-xs text-gray-500">יעד</p>
          <p className="text-xl font-bold text-orange-700">{targetScore}</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full max-w-xs bg-white/60 rounded-full h-3 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full transition-all duration-300"
          style={{ width: `${Math.min(100, (score / targetScore) * 100)}%` }}
        />
      </div>

      {/* Merge flash overlay */}
      {mergeFlash && (
        <div
          key={mergeFlash.id}
          className="fixed pointer-events-none z-50 text-2xl font-bold text-orange-600 animate-bounce"
          style={{ top: '40%', left: '50%', transform: 'translateX(-50%)' }}
        >
          <bdi dir="ltr">+{mergeFlash.value * 10}</bdi> ✨
        </div>
      )}

      {/* Canvas */}
      <MergeCanvas />

      <p className="text-orange-700 text-sm opacity-70">לחץ על הלוח כדי לשחרר מספר</p>
    </div>
  );
}
