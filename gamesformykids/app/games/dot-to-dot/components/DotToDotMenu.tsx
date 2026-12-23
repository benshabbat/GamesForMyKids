'use client';
import { useState } from 'react';
import Image from 'next/image';
import MenuScreen from '@/components/game/shared/MenuScreen';
import { DOT_TO_DOT_THEMES, getPicturesByTheme } from '../data/pictures';
import type { DotToDotTheme } from '../types';
import DotToDotPrintButton from './DotToDotPrintButton';

interface Props {
  onSelectPicture: (id: string) => void;
}

export default function DotToDotMenu({ onSelectPicture }: Props) {
  const [theme, setTheme] = useState<DotToDotTheme>('space');
  const pictures = getPicturesByTheme(theme);

  return (
    <MenuScreen
      emoji="🔢"
      title="נקודה לנקודה"
      description="חברו בין הנקודות לפי הסדר וגלו תמונה מפתיעה!"
      titleColor="text-purple-900 dark:text-purple-200"
      gradientClass="from-indigo-100 to-purple-200"
    >
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {DOT_TO_DOT_THEMES.map((t) => (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            aria-pressed={theme === t.id}
            className={`px-4 py-2 rounded-xl font-bold text-sm transition-all ${
              theme === t.id
                ? 'bg-yellow-400 text-yellow-900'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-gray-700 dark:text-indigo-200'
            }`}
          >
            {t.emoji} {t.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {pictures.map((p) => (
          <div key={p.id} className="bg-indigo-50 dark:bg-gray-700/50 rounded-2xl p-3 flex flex-col items-center gap-2">
            <button onClick={() => onSelectPicture(p.id)} className="flex flex-col items-center gap-2 w-full">
              {p.imageSrc ? (
                <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-white">
                  <Image src={p.imageSrc} alt={p.title} fill sizes="80px" className="object-contain" />
                </div>
              ) : (
                <span className="text-5xl">{p.emoji}</span>
              )}
              <span className="font-bold text-purple-900 dark:text-purple-200">{p.title}</span>
              <span className="text-xs text-gray-600 dark:text-gray-300">{p.points.length} נקודות</span>
            </button>
            <DotToDotPrintButton picture={p} />
          </div>
        ))}
      </div>
    </MenuScreen>
  );
}
