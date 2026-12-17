'use client';

import VsComputerScoreBar from '@/components/game/shared/VsComputerScoreBar';
import { useTakiStore } from '../takiGameStore';

export default function TakiScoreBar() {
  const playerScore   = useTakiStore((s) => s.playerScore);
  const computerScore = useTakiStore((s) => s.computerScore);
  const currentTurn   = useTakiStore((s) => s.currentTurn);

  return (
    <VsComputerScoreBar
      playerLabel={`🧑 אתה: ${playerScore}`}
      computerLabel={`🤖 מחשב: ${computerScore}`}
      isPlayerTurn={currentTurn === 'player'}
    />
  );
}
