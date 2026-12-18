'use client';

import { useShallow } from 'zustand/react/shallow';
import GameResultCard from '@/components/game/shared/GameResultCard';
import { usePongStore, WIN_SCORE } from '../pongStore';

interface Props {
  onRestart: () => void;
}

export default function PongResultOverlay({ onRestart }: Props) {
  // Read the store directly: calling usePongGame() here would start a second game instance.
  const { playerScore, aiScore } = usePongStore(useShallow(s => ({ playerScore: s.playerScore, aiScore: s.aiScore })));
  const playerWon = playerScore >= WIN_SCORE;
  return (
    <GameResultCard
      variant="overlay"
      emoji={playerWon ? '🏆' : '😢'}
      title={playerWon ? 'ניצחת!' : 'המחשב ניצח!'}
      bgClass="bg-black/70"
      stats={[
        { value: playerScore, label: 'אתה', bgClass: 'bg-green-50', textClass: 'text-green-500', labelClass: 'text-green-400' },
        { value: aiScore, label: 'מחשב', bgClass: 'bg-red-50', textClass: 'text-red-400', labelClass: 'text-red-400' },
      ]}
      classes={{ statLabel: 'text-xs' }}
      buttonClass="bg-gradient-to-l from-slate-600 to-slate-800"
      onRestart={onRestart}
      restartLabel="🔄 שוב!"
    />
  );
}
