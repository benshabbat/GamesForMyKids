'use client';
import GameResultCard from '@/components/game/shared/GameResultCard';

interface Props { score: number; total: number; onRestart: () => void; }

export default function WordClickerResult({ score, total, onRestart }: Props) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const stars = pct >= 90 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';

  return (
    <GameResultCard
      variant="plain"
      emoji={pct >= 80 ? '🎉' : '💪'}
      title="כל הכבוד!"
      bgClass="bg-gradient-to-br from-pink-100 to-fuchsia-100"
      classes={{
        emoji: 'text-7xl mb-4',
        title: 'text-3xl font-black text-pink-800 mb-2',
        actions: '',
        button: 'bg-pink-500 hover:bg-pink-600 active:scale-95 text-white font-black text-xl px-10 py-4 rounded-2xl shadow-lg transition-all',
      }}
      onRestart={onRestart}
      restartLabel="שחק שוב! 🔄"
    >
      <p className="text-6xl mb-2">{stars}</p>
      <p className="text-pink-700 text-xl font-bold mb-6">{score} מתוך {total} מילים בלי טעויות</p>
    </GameResultCard>
  );
}
