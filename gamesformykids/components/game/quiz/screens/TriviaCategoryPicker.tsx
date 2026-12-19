'use client';
import { useState } from 'react';
import MenuScreen, { MENU_LOOKS, MenuOptions } from '@/components/game/shared/MenuScreen';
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
        look={{ ...MENU_LOOKS.picker, card: 'bg-white rounded-3xl shadow-xl p-8 max-w-lg w-full text-center', emoji: 'text-6xl mb-4', title: 'text-3xl font-bold mb-2' }}
        gradientClass="from-amber-50 to-yellow-100"
        titleColor="text-amber-800"
        descriptionColor="text-amber-600"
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
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-100 flex flex-col items-center justify-center p-6" dir="rtl">
      <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center">
        <button
          onClick={() => setSelectedCategory(null)}
          className="mb-4 text-amber-600 hover:text-amber-800 text-sm font-medium flex items-center gap-1"
        >
          → חזרה לנושאים
        </button>
        <div className="text-5xl mb-3">{TRIVIA_CAT_CATEGORY_EMOJIS[selectedCategory]}</div>
        <h2 className="text-2xl font-bold text-amber-800 mb-2">{selectedCategory}</h2>
        <p className="text-amber-600 mb-6">בחר רמת קושי:</p>
        <MenuOptions
          items={TRIVIA_CAT_DIFFICULTIES}
          onSelect={(diff) => onStart(selectedCategory, diff)}
          className="flex flex-col gap-3"
          itemClassName={(diff) => `bg-gradient-to-r ${DIFFICULTY_COLORS[diff]} text-white font-bold py-4 px-6 rounded-2xl text-lg flex items-center justify-between hover:opacity-90 active:scale-95 transition-[opacity,transform] shadow-md`}
          renderItem={(diff) => <><span>{DIFFICULTY_EMOJIS[diff]}</span><span>{diff}</span><span className="opacity-0">x</span></>}
        />
      </div>
    </div>
  );
}
