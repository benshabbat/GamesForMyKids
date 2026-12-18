import GameResultCard from '@/components/game/shared/GameResultCard';
import { DRAG_LEVELS } from '../dragSortData';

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
      variant="plain"
      emoji={perfect ? '🏆' : '🎉'}
      title={perfect ? 'מושלם!' : 'כל הכבוד!'}
      bgStyle={{ background: 'linear-gradient(135deg, #a78bfa 0%, #f472b6 100%)' }}
      classes={{
        card: 'bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center',
        emoji: 'text-6xl mb-2',
        title: 'text-2xl font-black text-purple-800 mb-4',
        body: '',
        stats: 'bg-purple-50 rounded-2xl p-4 grid grid-cols-3 gap-3 mb-5',
        stat: '',
        statValue: 'text-2xl font-black',
        statLabel: 'text-xs text-gray-500',
        actions: 'flex flex-col gap-2',
      }}
      stats={[
        { value: score, label: 'בניסיון ראשון', textClass: 'text-purple-700' },
        { value: total, label: 'סה"כ', textClass: 'text-gray-600' },
        { value: errors, label: 'שגיאות', textClass: 'text-red-500' },
      ]}
      actions={[
        ...(hasNext ? [{ label: '➡️ רמה הבאה', onClick: onNext, className: 'bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 rounded-xl transition-all active:scale-95' }] : []),
        { label: '🔄 שחק שוב', onClick: onRestart, className: 'bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition-all' },
        { label: '← תפריט', onClick: onMenu, className: 'bg-gray-50 hover:bg-gray-100 text-gray-500 font-semibold py-2 rounded-xl transition-all text-sm' },
      ]}
    />
  );
}
