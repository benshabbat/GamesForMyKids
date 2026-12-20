'use client';

import MenuScreen from '@/components/game/shared/MenuScreen';
import { useNumberBubblesStore } from '../numberBubblesStore';

export default function NumberBubblesMenuScreen() {
  const best      = useNumberBubblesStore((s) => s.best);
  const startGame = useNumberBubblesStore((s) => s.startGame);

  return (
    <MenuScreen
      emoji="🔢"
      title="בועות מספרים"
      description="פוצץ את הבועות לפי הסדר: 1, 2, 3..."
      hint="כל רמה יש יותר מספרים!"
      gradientClass="from-sky-100 to-blue-200"
      buttonClass="from-sky-600 to-blue-600"
      onStart={startGame}
      startLabel="🔢 התחל!"
    >
      {best && (
        <p className="text-yellow-600 font-bold mb-2">🏆 שיא: רמה {best.level} ב-{best.time} שנ׳</p>
      )}
    </MenuScreen>
  );
}
