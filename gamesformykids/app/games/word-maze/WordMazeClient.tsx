'use client';
import { countLabel } from '@/lib/utils/hebrewText';
import { useWordMaze } from './useWordMaze';
import WordMazeCanvas from './components/WordMazeCanvas';
import { MAZE_WORD_LENGTH, type MazeDifficulty } from '@/lib/constants/wordMazeWords';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const GRADIENT = 'from-amber-100 to-emerald-100';
const BUTTON = 'from-amber-700 to-orange-700';
const LEVELS: MazeDifficulty[] = ['easy', 'medium', 'hard'];

const LEVEL_LABELS: Record<MazeDifficulty, string> = {
  easy: `קל (${MAZE_WORD_LENGTH.easy} אותיות)`,
  medium: `בינוני (${MAZE_WORD_LENGTH.medium} אותיות)`,
  hard: `קשה (${MAZE_WORD_LENGTH.hard} אותיות)`,
};

export default function WordMazeClient() {
  const {
    phase, targetWord, nextLetterIndex, score, wordsCompleted, bouncing,
    gridRef, playerRef, lettersRef,
    startGame, movePlayer, nextLevel, restart, backToMenu,
  } = useWordMaze();

  const letters = Array.from(targetWord);

  if (phase === 'menu') {
    return (
      <MenuScreen
        emoji="🗺️"
        title="מבוך מילים"
        description="נווט במבוך ואסוף אותיות בסדר הנכון כדי לאיית מילה!"
        hint={wordsCompleted > 0 ? `✅ השלמת ${countLabel(wordsCompleted, { one: 'מילה אחת', many: 'מילים' })} עד כה!` : undefined}
        titleColor="text-amber-800 dark:text-amber-200"
        gradientClass={GRADIENT}
      >
        <MenuOptions
          items={LEVELS}
          onSelect={(lvl) => startGame(lvl)}
          className="space-y-3"
          itemClassName={`w-full bg-linear-to-br ${BUTTON} text-white font-bold py-3 rounded-2xl shadow-lg active:scale-95 transition-transform`}
          renderItem={(lvl) => LEVEL_LABELS[lvl]}
        />
      </MenuScreen>
    );
  }

  if (phase === 'win') {
    return (
      <GameResultCard
        emoji="🎉"
        animateEmoji
        title="כל הכבוד!"
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        subtitle={<span className="text-4xl font-extrabold text-purple-700 dark:text-purple-300">{targetWord}</span>}
        stats={[{ value: score, label: 'ניקוד', bgClass: 'bg-amber-50', textClass: 'text-amber-700', labelClass: 'text-amber-800' }]}
        onRestart={nextLevel}
        restartLabel="הבא! ←"
        secondaryAction={{ label: 'שוב! 🎮', onClick: restart }}
        footer={
          <button onClick={backToMenu} className="mt-4 text-gray-500 dark:text-gray-400 underline text-sm">חזרה לתפריט</button>
        }
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center p-3 pt-4"
      style={{ background: 'linear-gradient(135deg, #fef3c7 0%, #d1fae5 100%)' }}
      dir="rtl">
      {/* Target word display */}
      <div className="w-full max-w-sm mb-3">
        <div className="bg-white rounded-2xl shadow p-3 flex gap-2 justify-center flex-wrap">
          {letters.map((ch, i) => (
            <div key={i}
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold border-2 transition-all ${
                i < nextLetterIndex
                  ? 'bg-green-100 border-green-500 text-green-700'
                  : i === nextLetterIndex
                  ? 'bg-purple-100 border-purple-500 text-purple-700 scale-110'
                  : 'bg-gray-100 border-gray-300 text-gray-400'
              }`}>
              {ch}
            </div>
          ))}
        </div>
        <div className="text-center text-xs text-gray-500 mt-1">
          {bouncing ? '❌ סדר שגוי — אסוף קודם את האות המודגשת!' : `אסוף: ${letters[nextLetterIndex] || '✅'}`}
        </div>
      </div>

      {/* Canvas */}
      <WordMazeCanvas
        gridRef={gridRef}
        playerRef={playerRef}
        lettersRef={lettersRef}
        bouncing={bouncing}
        onMove={movePlayer}
      />

      {/* Mobile arrow buttons — LTR so arrows match canvas direction */}
      <div dir="ltr" className="mt-4 grid grid-cols-3 gap-2 w-36">
        <div />
        <button onClick={() => movePlayer(-1, 0)}
          className="bg-white border-2 border-amber-400 rounded-xl h-12 text-xl font-bold active:scale-90 transition-transform shadow">
          ↑
        </button>
        <div />
        <button onClick={() => movePlayer(0, -1)}
          className="bg-white border-2 border-amber-400 rounded-xl h-12 text-xl font-bold active:scale-90 transition-transform shadow">
          ←
        </button>
        <button onClick={() => movePlayer(1, 0)}
          className="bg-white border-2 border-amber-400 rounded-xl h-12 text-xl font-bold active:scale-90 transition-transform shadow">
          ↓
        </button>
        <button onClick={() => movePlayer(0, 1)}
          className="bg-white border-2 border-amber-400 rounded-xl h-12 text-xl font-bold active:scale-90 transition-transform shadow">
          →
        </button>
      </div>

      <button onClick={backToMenu} className="mt-3 text-gray-400 underline text-xs">תפריט</button>
    </div>
  );
}
