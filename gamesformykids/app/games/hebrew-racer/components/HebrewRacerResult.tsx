import GameResultCard from '@/components/game/shared/GameResultCard';
import { TOTAL_CHECKPOINTS } from '../hebrewRacerData';

export default function HebrewRacerResult({
  score, checkpoint, won, onRestart,
}: {
  score: number; checkpoint: number; won: boolean; onRestart: () => void;
}) {
  return (
    <GameResultCard
      emoji={won ? '🏆' : '💥'}
      title={won ? 'ניצחת! כל המכשולים נצלחו!' : 'המרוץ נגמר'}
      gradientClass="from-sky-300 to-sky-100"
      buttonClass="from-sky-600 to-blue-600"
      score={score}
      stats={[
        { value: score, label: 'ניקוד', bgClass: 'bg-sky-50', textClass: 'text-sky-700', labelClass: 'text-sky-600', countUp: true },
        { value: `${checkpoint}/${TOTAL_CHECKPOINTS}`, label: 'מכשולים שצלחת', bgClass: 'bg-green-50', textClass: 'text-green-700', labelClass: 'text-green-600' },
      ]}
      onRestart={onRestart}
      restartLabel="שחק שוב! 🔄"
    />
  );
}
