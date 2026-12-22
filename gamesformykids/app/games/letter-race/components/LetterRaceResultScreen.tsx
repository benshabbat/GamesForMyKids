'use client';
import GameResultCard from '@/components/game/shared/GameResultCard';
import { useLetterRaceStore } from '../letterRaceStore';

export default function LetterRaceResultScreen() {
  const { score, best, correct, total, startGame } = useLetterRaceStore();
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <GameResultCard
      emoji="🏁"
      title="הסיום!"
      gradientClass="from-violet-100 to-purple-200"
      buttonClass="from-violet-500 to-purple-600"
      onRestart={startGame}
      restartLabel="🔄 שוב!"
      shareText={`🏁 זיהיתי ${score} נקודות במרוץ אותיות!`}
      score={score}
      best={best}
      stats={[
        { label: 'ניקוד', value: score, bgClass: 'bg-violet-50', textClass: 'text-violet-600', labelClass: 'text-violet-400' },
        { label: 'שיא', value: best, bgClass: 'bg-yellow-50', textClass: 'text-yellow-500', labelClass: 'text-yellow-400' },
        { label: 'נכון/סה"כ', value: `${correct}/${total}`, bgClass: 'bg-green-50', textClass: 'text-green-600', labelClass: 'text-green-400' },
        { label: 'דיוק', value: `${accuracy}%`, bgClass: 'bg-purple-50', textClass: 'text-purple-600', labelClass: 'text-purple-400' },
      ]}
    />
  );
}
