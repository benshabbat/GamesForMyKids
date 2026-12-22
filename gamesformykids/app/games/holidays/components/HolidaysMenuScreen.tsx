'use client';

import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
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
      gradientClass="from-blue-50 via-indigo-50 to-purple-100"
      titleColor="text-indigo-800 dark:text-indigo-300"
      descriptionColor="text-indigo-600 dark:text-indigo-300"
      emoji="🕍"
      title="חגי ישראל"
      description="למד על החגים ומשמעותם"
      hint={score > 0 && <>⭐ {score}/{maxScore} נקודות</>}
    >
      <MenuOptions
        items={holidays}
        getKey={(h) => h.id}
        onSelect={(_, i) => onStart(i)}
        className="grid grid-cols-2 gap-3"
        itemClassName={(h) => `p-3 rounded-2xl text-center shadow-md hover:shadow-lg transition hover:scale-105 active:scale-95 bg-gradient-to-br ${h.color} text-white`}
        renderItem={(h) => (
          <>
            <div className="text-3xl mb-1">{h.emoji}</div>
            <div className="font-bold text-sm">{h.name}</div>
            <div className="text-xs mt-0.5">{h.when}</div>
          </>
        )}
      />
    </MenuScreen>
  );
}
