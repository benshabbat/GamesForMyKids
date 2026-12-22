'use client';
import MenuScreen, { MenuRules } from '@/components/game/shared/MenuScreen';

interface Props { onStart: () => void; }

export default function WordClickerMenu({ onStart }: Props) {
  return (
    <MenuScreen
      emoji="👆"
      title="מילה בלחיצה"
      description="לחץ על האותיות בסדר הנכון ובנה מילים בעברית!"
      titleColor="text-pink-800 dark:text-pink-200"
      gradientClass="from-pink-100 via-rose-50 to-fuchsia-100"
      buttonClass="from-pink-500 to-fuchsia-500"
      startLabel="בואו נתחיל! 👆"
      onStart={onStart}
    >
      <MenuRules
        accentClass="bg-pink-50"
        items={[
          '👀 ראה את המילה',
          '👆 לחץ אותיות לפי הסדר',
          '🎉 השלם מילים וצבור נקודות!',
        ]}
      />
    </MenuScreen>
  );
}
