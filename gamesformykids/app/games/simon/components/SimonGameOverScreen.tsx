'use client';
import { ScoreBestResult } from '@/components/game/shared/createScoreBestResultScreen';

interface Props { score: number; best: number; onRestart: () => void; }

export default function SimonGameOverScreen({ score, best, onRestart }: Props) {
  return (
    <ScoreBestResult
      emoji="😵"
      title="טעית!"
      gradientClass="from-red-50 via-yellow-50 to-blue-100"
      buttonClass="from-red-500 to-rose-600"
      score={score}
      best={best}
      scoreLabel="סיבובים"
      onRestart={onRestart}
      restartLabel="🔄 שוב!"
      shareText={`🎮 הגעתי לרצף ${score} צבעים בסיימון!`}
    />
  );
}
