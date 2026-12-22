'use client';
import { countLabel } from '@/lib/utils/hebrewText';
import GameResultCard from '@/components/game/shared/GameResultCard';

interface Props {
  score: number;
  onNextPuzzle: () => void;
  onRestart: () => void;
}

export default function CrosswordResultScreen({ score, onNextPuzzle, onRestart }: Props) {
  return (
    <GameResultCard
      emoji="🏆"
      title="כל הכבוד!"
      subtitle="פתרת את התשבץ!"
      gradientClass="from-green-100 to-emerald-200"
      classes={{
        title: 'text-2xl font-bold text-green-800 dark:text-green-300 mb-2',
        subtitle: 'text-gray-600 dark:text-gray-300 mb-4',
      }}
      buttonClass="from-green-500 to-emerald-600"
      onRestart={onNextPuzzle}
      restartLabel="תשבץ הבא ➡️"
      secondaryAction={{ label: 'תפריט', onClick: onRestart }}
    >
      <p className="text-xl font-bold text-green-600 dark:text-green-400">השלמת {countLabel(score, { one: 'מילה אחת', many: 'מילים' })}</p>
    </GameResultCard>
  );
}
