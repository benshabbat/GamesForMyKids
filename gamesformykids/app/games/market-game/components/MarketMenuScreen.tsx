'use client';

import MenuScreen, { MENU_LOOKS, MenuOptions } from '@/components/game/shared/MenuScreen';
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
      look={{ ...MENU_LOOKS.hero, emoji: 'text-7xl mb-4', description: 'text-lg mb-1' }}
      gradientClass="from-yellow-100 via-orange-50 to-pink-100"
      titleColor="text-orange-800"
      descriptionColor="text-orange-600"
      emoji="🛒"
      title="שוק של ילדים"
      description="שרת לקוחות — תן להם מה שביקשו!"
    >
      <MenuOptions
        items={['easy', 'medium', 'hard'] as const}
        onSelect={(d) => onStart(d)}
        className="flex flex-col gap-4 w-full max-w-xs"
        itemClassName="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg border-2 border-orange-100 hover:border-orange-400 transition-all active:scale-95 text-right"
        renderItem={(d) => (
          <>
            <div className="text-2xl mb-1">{LEVELS[d].emoji}</div>
            <div className="font-bold text-orange-800 text-xl">{LEVELS[d].he}</div>
            <div className="text-sm text-gray-500">{LEVELS[d].desc}</div>
          </>
        )}
      />
    </MenuScreen>
  );
}
