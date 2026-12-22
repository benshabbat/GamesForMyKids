'use client';

import MenuScreen from '@/components/game/shared/MenuScreen';
import SoccerCategoryGrid from './SoccerCategoryGrid';
import type { SoccerCategory } from '@/lib/quiz/data/soccer';

interface Props {
  onStart: (cat: SoccerCategory) => void;
}

export default function SoccerMenuScreen({ onStart }: Props) {
  return (
    <MenuScreen
      emoji="⚽"
      title="כדורגל"
      description="שאלות על ספורט המלכים!"
      gradientClass="from-green-100 to-emerald-200"
      titleColor="text-green-700 dark:text-green-300"
    >
      <SoccerCategoryGrid onStart={onStart} />
    </MenuScreen>
  );
}
