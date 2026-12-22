'use client';

import MenuScreen, { MenuOptions } from '@/components/game/shared/MenuScreen';
import type { Difficulty } from '../marketStore';

const LEVELS: Record<Difficulty, { he: string; desc: string; emoji: string }> = {
  easy:   { he: 'קל',    desc: '1-5 פריטים, 30 שניות',  emoji: '🌱' },
  medium: { he: 'בינוני',desc: '1-10 פריטים, 20 שניות', emoji: '🌿' },
  hard:   { he: 'קשה',   desc: '1-20 פריטים, 15 שניות', emoji: '🌳' },
};

interface MarketMenuScreenProps {
  onStart: (difficulty: Difficulty) => void;
}

export default function MarketMenuScreen({ onStart }: MarketMenuScreenProps) {
  return (
    <MenuScreen
      gradientClass="from-yellow-100 via-orange-50 to-pink-100"
      titleColor="text-orange-800 dark:text-orange-300"
      descriptionColor="text-orange-600 dark:text-orange-300"
      emoji="🛒"
      title="שוק של ילדים"
      description="שרת לקוחות — תן להם מה שביקשו!"
    >
      <MenuOptions
        items={['easy', 'medium', 'hard'] as const}
        onSelect={(d) => onStart(d)}
        className="flex flex-col gap-3"
        itemClassName="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-sm hover:shadow-md border-2 border-orange-100 hover:border-orange-400 transition-all active:scale-95 text-start"
        renderItem={(d) => (
          <>
            <span className="text-3xl" aria-hidden>{LEVELS[d].emoji}</span>
            <span>
              <span className="block font-bold text-orange-800 text-xl">{LEVELS[d].he}</span>
              <span className="block text-sm text-gray-500">{LEVELS[d].desc}</span>
            </span>
          </>
        )}
      />
    </MenuScreen>
  );
}
