'use client';
import GameResultCard, { scoreBestStats } from './GameResultCard';

interface Props {
  emoji: string;
  title: string;
  score: number | string;
  scoreLabel?: string;
  /** Unit after both numbers, e.g. "m". */
  suffix?: string;
  scoreBgClass: string;
  scoreTextClass: string;
  scoreLabelClass: string;
  best: number | string;
  buttonClass: string;
  onRestart: () => void;
  backdropClass?: string;
  cardClass?: string;
  scoreSize?: string;
  gridMb?: string;
  buttonSizeClass?: string;
}

/** Score / best game-over card of the canvas arcade games: GameResultCard's overlay variant. */
export default function CanvasGameOverOverlay({
  emoji,
  title,
  score,
  scoreLabel = 'ניקוד',
  suffix = '',
  scoreBgClass,
  scoreTextClass,
  scoreLabelClass,
  best,
  buttonClass,
  onRestart,
  backdropClass = 'bg-black/60',
  cardClass = 'p-7 w-72',
  scoreSize = 'text-3xl',
  gridMb = 'mb-5',
  buttonSizeClass = 'py-4 text-xl',
}: Props) {
  return (
    <GameResultCard
      variant="overlay"
      emoji={emoji}
      title={title}
      bgClass={backdropClass}
      stats={scoreBestStats(score, best, {
        label: scoreLabel, bgClass: scoreBgClass, textClass: scoreTextClass, labelClass: scoreLabelClass, suffix,
      })}
      {...(typeof score === 'number' && typeof best === 'number' ? { score, best } : {})}
      buttonClass={buttonClass}
      onRestart={onRestart}
      restartLabel="🔄 שוב!"
      classes={{
        card: `bg-white rounded-3xl text-center shadow-2xl ${cardClass}`,
        stats: `grid grid-cols-2 gap-3 ${gridMb}`,
        statValue: `${scoreSize} font-black`,
        button: `w-full ${buttonSizeClass} rounded-2xl text-white font-black shadow-lg hover:opacity-90 active:scale-95 transition-[transform,opacity]`,
      }}
    />
  );
}
