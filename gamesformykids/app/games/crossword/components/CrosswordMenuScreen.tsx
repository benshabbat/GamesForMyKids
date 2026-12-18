'use client';

import MenuScreen, { MENU_LOOKS, MenuOptions } from '@/components/game/shared/MenuScreen';
import { CROSSWORD_PUZZLES } from '../data/puzzles';

interface Props {
  onStart: (puzzleIndex: number) => void;
}

export default function CrosswordMenuScreen({ onStart }: Props) {
  return (
    <MenuScreen
      look={MENU_LOOKS.hero}
      gradientClass="from-indigo-100 via-purple-50 to-pink-100"
      titleColor="text-indigo-800"
      descriptionColor="text-indigo-600"
      emoji="🔤"
      title="תשבץ עברי"
      description="מלא את התשבץ עם מילים עבריות!"
    >
      <MenuOptions
        items={CROSSWORD_PUZZLES}
        getKey={(p) => p.id}
        onSelect={(_, i) => onStart(i)}
        className="grid grid-cols-2 gap-3 mb-8 max-w-sm w-full"
        itemClassName="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg border-2 border-indigo-100 hover:border-indigo-400 transition-all active:scale-95 text-center"
        renderItem={(p, i) => (
          <>
            <div className="text-2xl mb-1">🧩</div>
            <div className="font-bold text-indigo-800 text-sm">{p.title}</div>
            <div className="text-xs text-gray-500 mt-1">תשבץ {i + 1}</div>
          </>
        )}
      />
    </MenuScreen>
  );
}
