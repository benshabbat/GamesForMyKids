'use client';
import { ScoreBestResult } from '@/components/game/shared/createScoreBestResultScreen';

interface Props { score: number; best: number; onRestart: () => void; }

export default function SimonGameOverScreen({ score, best, onRestart }: Props) {
  return (
    <ScoreBestResult
      emoji="😵"
      title="טעית!"
      gradientClass="from-gray-800 to-gray-900"
      buttonClass="from-gray-600 to-gray-800"
      score={score}
      best={best}
      scoreLabel="סיבובים"
      onRestart={onRestart}
      restartLabel="🔄 שוב!"
      shareText={`🎮 הגעתי לרצף ${score} צבעים בסיימון!`}
    />
  );
}
