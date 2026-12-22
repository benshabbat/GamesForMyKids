'use client';
import { HEBREW_ALPHABET } from '@/lib/constants/hebrewAlphabet';
import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';

import type { TraceDifficulty } from '../letterTraceStore';

const MODES: { value: TraceDifficulty; label: string; desc: string; className: string }[] = [
  { value: 'guided', label: '🌟 מודרך', desc: 'עם קו עזר', className: 'bg-blue-600 hover:bg-blue-700' },
  { value: 'free', label: '🚀 חופשי', desc: 'ללא קו עזר', className: 'bg-purple-600 hover:bg-purple-700' },
];

interface Props {
  onStart: (difficulty: TraceDifficulty) => void;
}

export default function LetterTraceMenu({ onStart }: Props) {
  return (
    <MenuScreen
      emoji="✏️"
      title="כתיבת אותיות"
      description="עקוב אחרי הקו ותרגל לכתוב את האותיות בעברית"
      titleColor="text-blue-800 dark:text-blue-200"
      gradientClass="from-blue-100 to-purple-200"
    >
      <MenuOptions
        items={MODES}
        getKey={(m) => m.value}
        onSelect={(m) => onStart(m.value)}
        className="flex flex-col gap-4"
        itemClassName={(m) => `${m.className} active:scale-95 text-white font-bold py-4 px-6 rounded-2xl text-lg transition-all shadow-md`}
        renderItem={(m) => (
          <>
            {m.label}
            <span className="block text-xs font-normal mt-0.5">{m.desc}</span>
          </>
        )}
      />

      <div className="mt-6 grid grid-cols-6 gap-1 text-xl opacity-50 dark:text-gray-300" aria-hidden="true">
        {HEBREW_ALPHABET.map((c) => (
          <span key={c}>{c}</span>
        ))}
      </div>
    </MenuScreen>
  );
}
