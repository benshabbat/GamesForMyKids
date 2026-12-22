'use client';

import { useTypingRaceGame } from './useTypingRaceGame';
import TypingDisplay from './components/TypingDisplay';
import HebrewKeyboard from './components/HebrewKeyboard';
import type { TypingLevel } from './typingWordBank';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const GRADIENT = 'from-indigo-100 to-violet-200';
const BUTTON = 'from-indigo-500 to-violet-600';

const LEVEL_LABELS: Record<TypingLevel, string> = {
  easy: 'קל — מילים קצרות',
  medium: 'בינוני — מילים בינוניות',
  hard: 'קשה — מילים ארוכות',
};

const LEVELS = Object.keys(LEVEL_LABELS) as TypingLevel[];

const MEDAL_DATA = {
  gold:   { emoji: '🥇', label: 'זהב!',  bg: 'from-yellow-300 to-amber-400',  text: 'text-amber-900' },
  silver: { emoji: '🥈', label: 'כסף!',  bg: 'from-slate-300 to-slate-400',   text: 'text-slate-900' },
  bronze: { emoji: '🥉', label: 'ארד!',  bg: 'from-orange-300 to-orange-400', text: 'text-orange-900' },
} as const;

export default function TypingRaceClient() {
  const {
    phase, words, currentIndex, currentWord, typedCount,
    errorCount, wordTimes, hasError, avgTimeMs, medal, accuracy,
    startGame, typeKey, restart, goToMenu,
  } = useTypingRaceGame();

  // ── Menu ──────────────────────────────────────────────────────────────────
  if (phase === 'menu') {
    return (
      <MenuScreen
        emoji="⌨️"
        title="קלדן מהיר"
        description="כתוב מילים עבריות כמה שיותר מהר — אות אחרי אות!"
        titleColor="text-indigo-800 dark:text-indigo-200"
        gradientClass={GRADIENT}
      >
        <MenuOptions
          items={LEVELS}
          onSelect={(lv) => startGame(lv)}
          className="flex flex-col gap-3"
          itemClassName={`bg-linear-to-r ${BUTTON} hover:opacity-90 text-white font-bold py-3 px-6 rounded-xl transition-all active:scale-95`}
          renderItem={(lv) => LEVEL_LABELS[lv]}
        />
      </MenuScreen>
    );
  }

  // ── Result ─────────────────────────────────────────────────────────────────
  if (phase === 'result') {
    const m = MEDAL_DATA[medal];
    const totalMs = wordTimes.reduce((a, b) => a + b, 0);
    const totalSec = (totalMs / 1000).toFixed(1);
    const avgSec = (avgTimeMs / 1000).toFixed(1);
    const cell = { bgClass: `bg-linear-to-br ${m.bg}`, textClass: m.text, labelClass: m.text };

    return (
      <GameResultCard
        emoji={m.emoji}
        title={`מדלייה ${m.label}`}
        subtitle={`ממוצע ${avgSec} שניות למילה`}
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        stats={[
          { value: words.length, label: 'מילים', ...cell },
          { value: `${totalSec}ש׳`, label: 'סה"כ זמן', ...cell },
          { value: errorCount, label: 'שגיאות', ...cell },
          { value: `${accuracy}%`, label: 'דיוק', ...cell },
        ]}
        onRestart={restart}
        restartLabel="🔄 שחק שוב"
        secondaryAction={{ label: '← תפריט ראשי', onClick: goToMenu }}
      />
    );
  }

  // ── Playing ────────────────────────────────────────────────────────────────
  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)' }}
    >
      <div className="bg-white rounded-3xl shadow-2xl p-5 max-w-lg w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-black text-indigo-700">⌨️ קלדן מהיר</span>
          <span className="text-sm font-semibold text-gray-400">שגיאות: {errorCount}</span>
        </div>

        {/* Word display */}
        <TypingDisplay
          word={currentWord}
          typedCount={typedCount}
          hasError={hasError}
          wordNumber={currentIndex + 1}
          total={words.length}
        />

        {/* Hebrew keyboard */}
        <HebrewKeyboard
          onKey={typeKey}
          targetLetter={currentWord[typedCount] ?? ''}
        />
      </div>
    </div>
  );
}
