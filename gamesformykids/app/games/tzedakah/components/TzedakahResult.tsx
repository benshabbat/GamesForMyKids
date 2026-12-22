'use client';
import GameResultCard from '@/components/game/shared/GameResultCard';
import { useTzedakahStore } from '../tzedakahStore';

export default function TzedakahResult() {
  const score          = useTzedakahStore((s) => s.score);
  const collectedCoins = useTzedakahStore((s) => s.collectedCoins);
  const startGame      = useTzedakahStore((s) => s.startGame);

  return (
    <GameResultCard
      emoji="🎉"
      title="המשחק נגמר!"
      gradientClass="from-sky-100 via-blue-100 to-indigo-200"
      buttonClass="from-green-700 to-emerald-700"
      score={score}
      stats={[
        { value: score, label: '💰 ניקוד', bgClass: 'bg-blue-50', textClass: 'text-blue-600', labelClass: 'text-blue-700', countUp: true },
        { value: collectedCoins, label: '🪙 מטבעות', bgClass: 'bg-green-50', textClass: 'text-green-600', labelClass: 'text-green-700' },
      ]}
      onRestart={startGame}
      restartLabel="🔄 שחק שוב"
    />
  );
}
