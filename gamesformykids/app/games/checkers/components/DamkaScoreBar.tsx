'use client';

import VsComputerScoreBar from '@/components/game/shared/VsComputerScoreBar';
import { useDamkaStore } from '../damkaStore';

export default function DamkaScoreBar() {
  const board         = useDamkaStore((s) => s.board);
  const playerScore   = useDamkaStore((s) => s.playerScore);
  const computerScore = useDamkaStore((s) => s.computerScore);
  const currentTurn   = useDamkaStore((s) => s.currentTurn);
  const message       = useDamkaStore((s) => s.message);

  const playerPieces = board.flat().filter(c => c.color === 'player').length;
  const compPieces   = board.flat().filter(c => c.color === 'computer').length;

  return (
    <>
      <VsComputerScoreBar
        playerLabel={`🔴 ${playerPieces} אסימונים`}
        computerLabel={`⚪ ${compPieces} אסימונים`}
        isPlayerTurn={currentTurn === 'player'}
        activeClass="bg-amber-400 text-gray-900"
      />

      <p className="text-amber-200 text-sm font-medium bg-black/30 rounded-xl py-2 px-4 text-center max-w-xs">
        {message}
      </p>

      <div className="flex gap-4 text-white text-sm">
        <span>🔴 ניצחונות: {playerScore}</span>
        <span>⚪ ניצחונות: {computerScore}</span>
      </div>
    </>
  );
}
