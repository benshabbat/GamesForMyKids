'use client';

import { useChessStore } from '../store/useChessStore';

export default function ChessScoreCards() {
  const playerScore = useChessStore((s) => s.playerScore);
  const computerScore = useChessStore((s) => s.computerScore);

  return (
    <div className="flex gap-3 w-full">
      <div className="flex-1 bg-amber-50 dark:bg-gray-700 rounded-2xl py-3 text-center">
        <div className="text-3xl leading-none mb-1">♙</div>
        <div className="text-amber-700 dark:text-amber-300 font-extrabold text-lg leading-none">{playerScore}</div>
        <div className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">ניצחונות</div>
      </div>
      <div className="flex-1 bg-amber-50 dark:bg-gray-700 rounded-2xl py-3 text-center">
        <div className="text-3xl leading-none mb-1">♟</div>
        <div className="text-amber-700 dark:text-amber-300 font-extrabold text-lg leading-none">{computerScore}</div>
        <div className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">ניצחונות</div>
      </div>
    </div>
  );
}
