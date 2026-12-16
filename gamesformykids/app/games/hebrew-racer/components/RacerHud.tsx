import LivesDisplay from '@/components/game/shared/LivesDisplay';
import { TOTAL_CHECKPOINTS } from '../hebrewRacerData';

interface RacerHudProps {
  lives: number;
  checkpoint: number;
  score: number;
  progressPct: number;
}

export default function RacerHud({ lives, checkpoint, score, progressPct }: RacerHudProps) {
  return (
    <>
      <div className="flex justify-between items-center px-4 py-2 bg-sky-600/60">
        <LivesDisplay lives={lives} size="text-xl" />
        <span className="text-white font-black text-sm">{checkpoint}/{TOTAL_CHECKPOINTS} מחסומים</span>
        <span className="text-yellow-200 font-black">⭐ {score}</span>
      </div>

      <div className="h-2 bg-sky-700/30">
        <div
          className="h-full bg-yellow-400 transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </>
  );
}
