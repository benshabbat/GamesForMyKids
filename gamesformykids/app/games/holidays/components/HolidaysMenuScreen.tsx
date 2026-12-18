'use client';

import MenuScreen, { MENU_LOOKS, MenuOptions } from '@/components/game/shared/MenuScreen';
import type { Holiday } from '../data/holidays';

interface Props {
  holidays: Holiday[];
  score: number;
  maxScore: number;
  onStart: (index: number) => void;
}

export default function HolidaysMenuScreen({ holidays, score, maxScore, onStart }: Props) {
  return (
    <MenuScreen
      look={{ ...MENU_LOOKS.page, card: 'max-w-2xl mx-auto', hint: 'mt-2 text-sm text-indigo-500' }}
      gradientClass="from-blue-50 via-indigo-50 to-purple-100"
      titleColor="text-indigo-800"
      descriptionColor="text-indigo-600"
      emoji="🕍"
      title="חגי ישראל"
      description="למד על החגים ומשמעותם"
      hint={score > 0 && <>⭐ {score} / {maxScore} נקודות</>}
    >
      <MenuOptions
        items={holidays}
        getKey={(h) => h.id}
        onSelect={(_, i) => onStart(i)}
        className="grid grid-cols-2 sm:grid-cols-3 gap-4"
        itemClassName={(h) => `p-4 rounded-2xl text-center shadow-md hover:shadow-lg transition hover:scale-105 active:scale-95 bg-gradient-to-br ${h.color} text-white`}
        renderItem={(h) => (
          <>
            <div className="text-4xl mb-2">{h.emoji}</div>
            <div className="font-bold text-sm">{h.name}</div>
            <div className="text-xs opacity-80 mt-0.5">{h.when}</div>
          </>
        )}
      />
    </MenuScreen>
  );
}
