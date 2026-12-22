import GameResultCard from '@/components/game/shared/GameResultCard';
import { DRAG_LEVELS } from '../dragSortData';

const PRIMARY = 'w-full py-4 rounded-2xl bg-linear-to-l from-purple-500 to-pink-500 text-white font-bold hover:opacity-90 active:scale-95 transition-[transform,opacity]';
const SECONDARY = 'w-full py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';

export function DragSortResultScreen({
  score, total, errors, levelIndex,
  onRestart, onNext, onMenu,
}: {
  score: number; total: number; errors: number; levelIndex: number;
  onRestart: () => void; onNext: () => void; onMenu: () => void;
}) {
  const perfect = errors === 0;
  const hasNext = levelIndex < DRAG_LEVELS.length - 1;
  return (
    <GameResultCard
      emoji={perfect ? '🏆' : '🎉'}
      title={perfect ? 'מושלם!' : 'כל הכבוד!'}
      gradientClass="from-violet-100 to-pink-100"
      classes={{ actions: 'flex flex-col gap-2' }}
      perfect={perfect}
      stats={[
        { value: score, label: 'בניסיון ראשון', bgClass: 'bg-purple-50', textClass: 'text-purple-700', labelClass: 'text-purple-400' },
        { value: total, label: 'סה"כ', bgClass: 'bg-gray-50', textClass: 'text-gray-600', labelClass: 'text-gray-400' },
        { value: errors, label: 'שגיאות', bgClass: 'bg-red-50', textClass: 'text-red-500', labelClass: 'text-red-400' },
      ]}
      actions={[
        ...(hasNext ? [{ label: '➡️ רמה הבאה', onClick: onNext, className: PRIMARY }] : []),
        { label: '🔄 שחק שוב', onClick: onRestart, className: hasNext ? SECONDARY : PRIMARY },
        { label: '← תפריט', onClick: onMenu, className: SECONDARY },
      ]}
    />
  );
}
