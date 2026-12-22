'use client';
import GameResultCard from '@/components/game/shared/GameResultCard';

interface MarketResultScreenProps {
  score: number;
  totalCustomers: number;
  onPlayAgain: () => void;
  onRestart: () => void;
}

export default function MarketResultScreen({ score, totalCustomers, onPlayAgain, onRestart }: MarketResultScreenProps) {
  const pct = Math.round((score / totalCustomers) * 100);
  return (
    <GameResultCard
      emoji={pct >= 80 ? '🏆' : pct >= 50 ? '😊' : '💪'}
      title="סגרנו!"
      subtitle={`שירתת נכון ${score === 1 ? 'לקוח אחד' : `${score} לקוחות`} מתוך ${totalCustomers}`}
      gradientClass="from-green-100 to-emerald-200"
      classes={{
        title: 'text-2xl font-bold text-green-800 dark:text-green-300 mb-2',
        subtitle: 'text-gray-600 dark:text-gray-300 mb-4',
      }}
      buttonClass="from-green-500 to-emerald-600"
      onRestart={onPlayAgain}
      restartLabel="שחק שוב"
      secondaryAction={{ label: 'תפריט', onClick: onRestart }}
      celebrate={score > 0}
      perfect={pct === 100}
    >
      <p className="text-xl font-bold text-green-600 dark:text-green-400">{pct}% הצלחה</p>
    </GameResultCard>
  );
}
