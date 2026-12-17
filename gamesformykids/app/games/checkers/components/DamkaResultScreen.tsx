'use client';

import { useDamkaStore } from '../damkaStore';
import GameResultCard from '@/components/game/shared/GameResultCard';

export default function DamkaResultScreen() {
  const phase         = useDamkaStore((s) => s.phase);
  const playerScore   = useDamkaStore((s) => s.playerScore);
  const computerScore = useDamkaStore((s) => s.computerScore);
  const startGame     = useDamkaStore((s) => s.startGame);

  return (
    <GameResultCard
      emoji={phase === 'won' ? '🎉' : phase === 'draw' ? '🤝' : '😢'}
      title={phase === 'won' ? 'ניצחת!' : phase === 'draw' ? 'תיקו!' : 'המחשב ניצח!'}
      gradientClass="from-amber-50 to-yellow-100"
      buttonClass="from-amber-400 to-orange-500"
      onRestart={startGame}
      restartLabel="🔄 שחק שוב"
    >
      <div className="flex gap-6 text-gray-700 text-xl font-semibold justify-center">
        <span>🔴 אתה: {playerScore}</span>
        <span>⚪ מחשב: {computerScore}</span>
      </div>
    </GameResultCard>
  );
}
