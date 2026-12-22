'use client';
import { countLabel } from '@/lib/utils/hebrewText';
import { useMazeGame } from './useMazeGame';
import { useHoldRepeat } from './useHoldRepeat';
import { useSwipe } from './useSwipe';
import MazeCanvas from './components/MazeCanvas';
import MenuScreen from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const LEVEL_NAMES = ['מפה קטנה 5×5', 'מפה בינונית 7×7', 'מפה גדולה 9×9', 'מפה ענקית 11×11', 'מבוך המומחים 13×13'];
const TOTAL_LEVELS = 5;
const GRADIENT = 'from-indigo-100 to-purple-200';

export default function MazeClient() {
  const { phase, level, starsCollectedThisLevel, totalStarsCollected, startGame, move, nextLevel, reset } = useMazeGame();
  const swipe = useSwipe(move);

  if (phase === 'idle') {
    return (
      <MenuScreen
        emoji="🧩"
        title="מבוך"
        description="נווט את הדמות דרך המבוך, אסוף כוכבים, והגע לדלת!"
        gradientClass={GRADIENT}
        titleColor="text-indigo-800 dark:text-indigo-300"
        buttonClass="from-indigo-500 to-purple-600"
        onStart={startGame}
        startLabel="🚀 התחל משחק"
      >
        <div className="bg-indigo-50 dark:bg-gray-700 rounded-2xl p-4 text-sm text-indigo-700 dark:text-indigo-200 space-y-1">
          <p>5 רמות — מ-5×5 עד 13×13</p>
          <p>חיצי מקלדת, החלקה על הלוח או כפתורי הכיוון 🕹️</p>
        </div>
      </MenuScreen>
    );
  }

  if (phase === 'gameComplete') {
    return (
      <GameResultCard
        emoji="🏆"
        title="כל הכבוד!"
        subtitle={`ניצחת את כל ${TOTAL_LEVELS} המבוכים!`}
        gradientClass={GRADIENT}
        buttonClass="from-indigo-500 to-purple-600"
        onRestart={reset}
        restartLabel="🔄 שחק שוב"
        celebrate
      >
        <p className="text-2xl font-bold text-yellow-600">⭐ {countLabel(totalStarsCollected, { one: 'כוכב אחד', many: 'כוכבים' })}</p>
      </GameResultCard>
    );
  }

  if (phase === 'levelComplete') {
    return (
      <GameResultCard
        emoji="🎉"
        title={`רמה ${level + 1} הושלמה!`}
        gradientClass={GRADIENT}
        buttonClass="from-indigo-500 to-purple-600"
        onRestart={nextLevel}
        restartLabel="➡️ רמה הבאה"
        celebrate={false}
      >
        <div className="flex flex-col items-center gap-1">
          <p className="text-xl font-bold text-yellow-600">⭐ {countLabel(starsCollectedThisLevel, { one: 'כוכב אחד', many: 'כוכבים' })} ברמה זו</p>
          <p className="text-lg text-indigo-700 dark:text-indigo-300">סה&quot;כ: {countLabel(totalStarsCollected, { one: 'כוכב אחד', many: 'כוכבים' })}</p>
          {level + 1 < TOTAL_LEVELS && (
            <p className="text-sm text-gray-500 dark:text-gray-400">הרמה הבאה: {LEVEL_NAMES[level + 1]}</p>
          )}
        </div>
      </GameResultCard>
    );
  }

  // Playing phase
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-900 to-purple-900 flex flex-col items-center p-4 gap-3">
      <div className="flex items-center justify-between w-full max-w-sm pt-2" dir="rtl">
        <span className="text-white font-bold text-sm">רמה {level + 1}/{TOTAL_LEVELS}</span>
        <span className="text-indigo-300 text-xs">{LEVEL_NAMES[level]}</span>
        <span className="text-yellow-300 font-bold">⭐ {totalStarsCollected}</span>
      </div>

      {/* touch-none: a swipe on the board moves the character instead of scrolling the page */}
      <div className="touch-none w-full max-w-sm" {...swipe}>
        <MazeCanvas />
      </div>

      <p className="text-xs text-indigo-400">הגע ל-🚪 כדי לסיים</p>

      {/* D-pad for mobile — LTR so ◀ sits on the left */}
      <div className="grid grid-cols-3 gap-2" dir="ltr">
        <div />
        <DPadBtn label="▲" onClick={() => move('N')} />
        <div />
        <DPadBtn label="◀" onClick={() => move('W')} />
        <div className="w-14 h-14" />
        <DPadBtn label="▶" onClick={() => move('E')} />
        <div />
        <DPadBtn label="▼" onClick={() => move('S')} />
        <div />
      </div>
    </div>
  );
}

function DPadBtn({ label, onClick }: { label: string; onClick: () => void }) {
  const hold = useHoldRepeat(onClick);
  return (
    <button
      {...hold}
      className="w-14 h-14 bg-indigo-700 hover:bg-indigo-600 active:bg-indigo-500 text-white text-2xl font-bold rounded-xl shadow-md transition-transform active:scale-90 select-none"
    >
      {label}
    </button>
  );
}
