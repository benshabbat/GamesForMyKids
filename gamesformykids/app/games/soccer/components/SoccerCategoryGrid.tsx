'use client';

import { SOCCER_CATEGORIES, type SoccerCategory } from '@/lib/quiz/data/soccer';
import { CATEGORY_COLORS, CATEGORY_ICONS } from './SoccerShared';

/** "הכל" fills its own row; when the rest leave one tile alone in the last row, it fills that row too. */
const LAST_ALONE = SOCCER_CATEGORIES.filter((c) => c !== 'הכל').length % 2 === 1;

interface Props {
  onStart: (cat: SoccerCategory) => void;
}

export default function SoccerCategoryGrid({ onStart }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 w-full">
      {SOCCER_CATEGORIES.map((cat, i) => (
        <button
          key={cat}
          onClick={() => onStart(cat)}
          className={`py-3 px-4 rounded-xl font-bold text-white shadow-lg active:scale-95 transition bg-gradient-to-br ${CATEGORY_COLORS[cat] ?? 'from-green-500 to-emerald-600'} ${cat === 'הכל' ? 'col-span-2 py-4 text-xl' : ''} ${i === SOCCER_CATEGORIES.length - 1 && LAST_ALONE ? 'col-span-2' : ''}`}
        >
          <span className="me-1">{CATEGORY_ICONS[cat] ?? '⚽'}</span> {cat}
        </button>
      ))}
    </div>
  );
}
