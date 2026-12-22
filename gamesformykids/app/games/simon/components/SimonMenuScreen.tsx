'use client';
import MenuScreen from '@/components/game/shared/MenuScreen';

interface Props { best: number; onStart: () => void; }

export default function SimonMenuScreen({ best, onStart }: Props) {
  return (
    <MenuScreen
      emoji="🔴"
      title="סיימון אומר"
      description="צפה בסדר הצבעים וחזור עליהם בדיוק!"
      hint="כל סיבוב — עוד צבע אחד"
      gradientClass="from-red-50 via-yellow-50 to-blue-100"
      buttonClass="from-red-500 to-rose-600"
      startLabel="🔴 התחל!"
      best={best}
      onStart={onStart}
    />
  );
}
