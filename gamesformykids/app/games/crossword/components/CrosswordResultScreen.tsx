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
      variant="plain"
      emoji="🏆"
      title="כל הכבוד!"
      subtitle="פתרת את התשבץ!"
      bgClass="bg-gradient-to-br from-green-100 to-emerald-200"
      classes={{
        root: 'min-h-screen flex flex-col items-center justify-center p-4',
        card: 'text-center',
        emoji: 'text-7xl mb-6',
        title: 'text-4xl font-bold text-green-800 mb-4',
        subtitle: 'text-2xl text-green-700 mb-2',
        actions: 'flex flex-wrap gap-4 justify-center',
        button: 'px-8 py-4 bg-green-500 text-white text-xl font-bold rounded-2xl hover:bg-green-600 active:scale-95 transition-all shadow-lg',
      }}
      onRestart={onNextPuzzle}
      restartLabel="תשבץ הבא ➡️"
      secondaryAction={{
        label: 'תפריט',
        onClick: onRestart,
        className: 'px-8 py-4 bg-white text-green-700 text-xl font-bold rounded-2xl border-2 border-green-400 hover:bg-green-50 active:scale-95 transition-all shadow-lg',
      }}
    >
      <p className="text-xl text-green-600 mb-8">השלמת {countLabel(score, { one: 'מילה אחת', many: 'מילים' })}</p>
    </GameResultCard>
  );
}
