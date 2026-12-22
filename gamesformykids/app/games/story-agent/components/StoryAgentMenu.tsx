'use client';
import MenuScreen from '@/components/game/shared/MenuScreen';

interface Props {
  onStart: () => void;
}

export default function StoryAgentMenu({ onStart }: Props) {
  return (
    <MenuScreen
      emoji="🪄"
      title="סיפור קסום"
      description="כל סיפור שונה — אתה מחליט מה קורה הלאה!"
      gradientClass="from-indigo-50 to-fuchsia-50"
      titleColor="text-indigo-800 dark:text-indigo-300"
      buttonClass="from-indigo-600 to-purple-600"
      onStart={onStart}
      startLabel="✨ התחל הרפתקה חדשה"
    />
  );
}
