"use client";

import { useUniversalGame } from '@/hooks/shared/game-state/useUniversalGame';
import { useKeyboardAnswerSelect } from '@/hooks/shared/useKeyboardAnswerSelect';
import { BaseGameItem } from "@/lib/types/core/base";
import { GameCardGrid } from "./cards/GameCardGrid";
import TipsBox from "./feedback/TipsBox";

export default function GameMainContent() {
  const game = useUniversalGame();
  const keyboardEnabled = game.isPlaying && !game.showCelebration;

  const { focusedIdx } = useKeyboardAnswerSelect(
    game.options.length,
    (idx) => {
      const item = game.options[idx] as BaseGameItem | undefined;
      if (item) game.handleItemClick(item);
    },
    keyboardEnabled,
    'grid-cols-2 md:grid-cols-4',
  );

  return (
    <div className="space-y-8">
      {/* 🎯 Game Grid */}
      <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
        <GameCardGrid
          items={game.options as BaseGameItem[]}
          currentChallenge={game.currentChallenge}
          gridCols="grid-cols-2 md:grid-cols-4"
          maxWidth="max-w-4xl"
          {...(keyboardEnabled ? { focusedIdx } : {})}
          renderCustomCard={(item: BaseGameItem) => (
            <game.CardComponent item={item} onClick={game.handleItemClick} />
          )}
        />

        {/* Keyboard hints — desktop only */}
        {keyboardEnabled && (
          <div className="hidden md:flex justify-center gap-3 mt-4" aria-hidden>
            {game.options.slice(0, 4).map((_, idx) => (
              <span
                key={idx}
                className={`text-xs font-mono px-2 py-0.5 rounded border transition-colors ${
                  idx === focusedIdx
                    ? 'border-blue-400 text-blue-600 bg-blue-50'
                    : 'border-gray-300 text-gray-400 bg-gray-50'
                }`}
              >
                [{idx + 1}]
              </span>
            ))}
          </div>
        )}
      </div>

      {/* No hints box: the generated hints name the answer ("רמז ראייתי: 🐶", its first letter),
          and the box that held them stayed an empty yellow panel after every wrong answer. */}

      {/* 📊 Quick Stats + finish. A card game has no last question: "finish" ends it — the score
          is saved, the best score and "practise mistakes" appear on the start screen. */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => game.setShowProgressModal(true)}
          className="
            px-6 py-3 bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-xl shadow-lg
            hover:from-purple-700 hover:to-pink-700 transform hover:scale-105
            transition-transform duration-200 font-bold
          "
        >
          📈 דיוק משחק: {Math.round(game.currentAccuracy)}%
        </button>
        <button
          onClick={() => game.resetGame()}
          className="px-6 py-3 min-h-11 bg-white/90 text-gray-800 rounded-xl shadow-lg font-bold hover:bg-white transition-colors"
        >
          🏁 סיום משחק
        </button>
      </div>

      {/* 💡 Tips */}
      <div className="bg-blue-50/80 backdrop-blur-sm rounded-2xl shadow-lg">
        <TipsBox />
      </div>
    </div>
  );
}
