'use client';
import { useState } from 'react';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import {
  TRIVIA_CAT_CATEGORIES,
  TRIVIA_CAT_DIFFICULTIES,
  TRIVIA_CAT_CATEGORY_EMOJIS,
  DIFFICULTY_EMOJIS,
  DIFFICULTY_COLORS,
  type TriviaCatCategory,
  type TriviaCatDifficulty,
} from '@/lib/quiz/data/trivia-categories';

interface Props {
  onStart: (category: TriviaCatCategory, difficulty: TriviaCatDifficulty) => void;
}

export default function TriviaCategoryPicker({ onStart }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<TriviaCatCategory | null>(null);

  if (!selectedCategory) {
    return (
      <MenuScreen
        gradientClass="from-amber-50 to-yellow-100"
        titleColor="text-amber-800 dark:text-amber-300"
        descriptionColor="text-amber-700 dark:text-amber-300"
        emoji="🧠"
        title="טריוויה מדורגת"
        description="בחר נושא להתחלה!"
      >
        <MenuOptions
          items={TRIVIA_CAT_CATEGORIES}
          onSelect={(cat) => setSelectedCategory(cat)}
          className="grid grid-cols-2 gap-3"
          itemClassName="flex flex-col items-center gap-2 p-4 rounded-2xl border-2 border-amber-200 hover:border-amber-400 hover:bg-amber-50 transition-[border-color,background-color,transform] active:scale-95 bg-white"
          renderItem={(cat) => <><span className="text-3xl">{TRIVIA_CAT_CATEGORY_EMOJIS[cat]}</span><span className="font-bold text-gray-700">{cat}</span></>}
        />
      </MenuScreen>
    );
  }

  return (
    <MenuScreen
      gradientClass="from-amber-50 to-yellow-100"
      titleColor="text-amber-800 dark:text-amber-300"
      descriptionColor="text-amber-700 dark:text-amber-300"
      emoji={TRIVIA_CAT_CATEGORY_EMOJIS[selectedCategory]}
      title={selectedCategory}
      description="בחר רמת קושי:"
      footer={
        <button
          onClick={() => setSelectedCategory(null)}
          className="text-amber-600 hover:text-amber-800 dark:text-amber-300 dark:hover:text-amber-200 text-sm font-medium"
        >
          → חזרה לנושאים
        </button>
      }
    >
      <MenuOptions
        items={TRIVIA_CAT_DIFFICULTIES}
        onSelect={(diff) => onStart(selectedCategory, diff)}
        className="flex flex-col gap-3"
        itemClassName={(diff) => `bg-gradient-to-r ${DIFFICULTY_COLORS[diff]} text-white font-bold py-4 px-6 rounded-2xl text-lg flex items-center justify-between hover:opacity-90 active:scale-95 transition-[opacity,transform] shadow-md`}
        renderItem={(diff) => <><span>{DIFFICULTY_EMOJIS[diff]}</span><span>{diff}</span><span className="opacity-0" aria-hidden>x</span></>}
      />
    </MenuScreen>
  );
}
