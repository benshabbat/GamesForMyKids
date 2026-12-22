'use client';

import GameResultCard from '@/components/game/shared/GameResultCard';
import { useSoccerResult } from '../hooks/useSoccerResult';

interface Props {
  onRestart: () => void;
}

export default function SoccerResultScreen({ onRestart }: Props) {
  const { trophy, msg, score, total, pct } = useSoccerResult();

  return (
    <GameResultCard
      emoji={trophy}
      title={msg}
      gradientClass="from-green-100 to-emerald-200"
      buttonClass="from-green-600 to-emerald-700"
      stats={[
        { value: `${score}/${total}`, label: 'תשובות נכונות', bgClass: 'bg-green-50' },
        { value: `${pct}%`, label: 'הצלחה', bgClass: 'bg-emerald-50' },
      ]}
      onRestart={onRestart}
      restartLabel="שחק שוב ⚽"
    />
  );
}
