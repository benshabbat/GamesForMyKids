'use client';
import GameResultCard from '@/components/game/shared/GameResultCard';

interface Props { score: number; total: number; onRestart: () => void; }

export default function WordClickerResult({ score, total, onRestart }: Props) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const stars = pct >= 90 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';

  return (
    <GameResultCard
      emoji={pct >= 80 ? '🎉' : '💪'}
      title="כל הכבוד!"
      subtitle={<span className="text-4xl">{stars}</span>}
      gradientClass="from-pink-100 via-rose-50 to-fuchsia-100"
      buttonClass="from-pink-500 to-fuchsia-500"
      stats={[
        { value: `${score}/${total}`, label: 'מילים בלי טעויות', bgClass: 'bg-pink-50', textClass: 'text-pink-600', labelClass: 'text-pink-700' },
        { value: `${pct}%`, label: 'הצלחה', bgClass: 'bg-fuchsia-50', textClass: 'text-fuchsia-600', labelClass: 'text-fuchsia-700' },
      ]}
      onRestart={onRestart}
      restartLabel="שחק שוב! 🔄"
    />
  );
}
