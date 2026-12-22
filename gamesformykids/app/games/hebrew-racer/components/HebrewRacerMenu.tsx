import MenuScreen, { MenuRules } from '@/components/game/shared/MenuScreen';
import { TOTAL_CHECKPOINTS } from '../hebrewRacerData';

export default function HebrewRacerMenu({ onStart }: { onStart: () => void }) {
  return (
    <MenuScreen
      emoji="🏍️"
      title="מרוץ מכשולים עברי"
      description="ענה נכון — קפץ מעל המכשול!"
      titleColor="text-sky-800 dark:text-sky-200"
      gradientClass="from-sky-300 to-sky-100"
      buttonClass="from-sky-600 to-blue-600"
      startLabel="התחל לרוץ! 🏍️"
      onStart={onStart}
    >
      <MenuRules
        accentClass="bg-sky-50"
        items={[
          '🪨 מכשול מתקרב — שאלה עולה',
          '✅ תשובה נכונה = קפיצה!',
          '❤️ יש לך 3 חיים — בהצלחה!',
          `🏆 צלח ${TOTAL_CHECKPOINTS} מכשולים כדי לנצח!`,
        ]}
      />
    </MenuScreen>
  );
}
