'use client';

import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import { CROSSWORD_PUZZLES } from '../data/puzzles';

interface Props {
  onStart: (puzzleIndex: number) => void;
}

export default function CrosswordMenuScreen({ onStart }: Props) {
  return (
    <MenuScreen
      gradientClass="from-indigo-100 via-purple-50 to-pink-100"
      titleColor="text-indigo-800 dark:text-indigo-300"
      descriptionColor="text-indigo-600 dark:text-indigo-300"
      emoji="א"
      title="תשבץ עברי"
      description="מלא את התשבץ עם מילים עבריות!"
    >
      <MenuOptions
        items={CROSSWORD_PUZZLES}
        getKey={(p) => p.id}
        onSelect={(_, i) => onStart(i)}
        className="grid grid-cols-2 gap-2"
        itemClassName="bg-white rounded-2xl px-3 py-2.5 shadow-sm hover:shadow-md border-2 border-indigo-100 hover:border-indigo-400 transition-all active:scale-95 text-center"
        renderItem={(p, i) => (
          <>
            <div className="font-bold text-indigo-800 text-sm">🧩 {p.title}</div>
            <div className="text-xs text-gray-500 mt-0.5">תשבץ {i + 1}</div>
          </>
        )}
      />
    </MenuScreen>
  );
}
