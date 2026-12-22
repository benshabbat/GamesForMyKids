'use client';

import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import { ENCYCLOPEDIA_CATEGORIES } from '@/lib/constants/encyclopediaData';
import { useEncyclopediaStore } from '../encyclopediaStore';

export default function EncyclopediaCategoryGrid() {
  const selectCategory = useEncyclopediaStore((s) => s.selectCategory);
  const showCollection = useEncyclopediaStore((s) => s.showCollection);
  const collection = useEncyclopediaStore((s) => s.collection);

  return (
    <MenuScreen
      emoji="📚"
      title="אנציקלופדיה לילדים"
      description="בחר נושא ולמד עובדות מדהימות!"
      gradientClass="from-cyan-50 to-blue-100"
      titleColor="text-blue-800 dark:text-blue-300"
    >
      <MenuOptions
        items={ENCYCLOPEDIA_CATEGORIES}
        onSelect={(cat) => selectCategory(cat.id)}
        getKey={(cat) => cat.id}
        className="grid grid-cols-2 gap-3 mb-4"
        // An odd last category spans the row instead of sitting alone in one column.
        itemClassName={(cat, i) => `bg-linear-to-br ${cat.bgGradient} text-white rounded-2xl p-4 flex flex-col items-center gap-2 shadow-lg active:scale-95 transition-transform ${i === ENCYCLOPEDIA_CATEGORIES.length - 1 && i % 2 === 0 ? 'col-span-2' : ''}`}
        renderItem={(cat) => (
          <>
            <span className="text-5xl">{cat.emoji}</span>
            <span className="text-lg font-bold">{cat.name}</span>
          </>
        )}
      />

      <button
        onClick={showCollection}
        className="w-full bg-linear-to-r from-yellow-700 to-amber-700 text-white rounded-2xl p-4 flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform"
      >
        <span className="text-3xl">⭐</span>
        <span className="text-xl font-bold">האוסף שלי</span>
        {collection.size > 0 && (
          <span className="bg-white text-amber-600 rounded-full px-3 py-0.5 font-bold text-sm">
            {collection.size}
          </span>
        )}
      </button>
    </MenuScreen>
  );
}
