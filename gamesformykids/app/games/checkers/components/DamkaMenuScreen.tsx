'use client';

import MenuScreen from '@/components/game/shared/MenuScreen';
import { DifficultyPicker } from '@/components/game/shared/DifficultyPicker';
import { useDamkaStore } from '../damkaStore';

export default function DamkaMenuScreen() {
  const playerScore   = useDamkaStore((s) => s.playerScore);
  const computerScore = useDamkaStore((s) => s.computerScore);
  const startGame     = useDamkaStore((s) => s.startGame);

  return (
    <MenuScreen
      emoji="♟️"
      title="דמקה"
      description="משחק הדמקה הקלאסי נגד המחשב!"
      gradientClass="from-amber-50 to-orange-100"
      titleColor="text-amber-800 dark:text-amber-300"
      buttonClass="from-amber-600 to-orange-700"
      onStart={startGame}
      startLabel="🎮 התחל משחק"
    >
      {(playerScore > 0 || computerScore > 0) && (
        <div className="flex justify-center gap-6 text-gray-700 dark:text-gray-200 text-lg font-semibold mb-2">
          <span>🔴 אתה: {playerScore}</span>
          <span>⚪ מחשב: {computerScore}</span>
        </div>
      )}
      <DifficultyPicker />
      <div className="bg-amber-50 dark:bg-gray-700/50 rounded-2xl p-4 text-gray-600 dark:text-gray-300 text-sm space-y-1">
        <p className="font-bold text-gray-700 dark:text-gray-200 mb-2">כללים:</p>
        <p>🔴 האסימונים שלך = אדום (מלמטה↑)</p>
        <p>⚪ המחשב = לבן (מלמעלה↓)</p>
        <p>👑 הגע לצד השני להפוך למלך (זז בכל כיוון)</p>
        <p>⚡ חובה לקפוץ כשיש הזדמנות!</p>
        <p>🏆 נצח כשלמחשב אין אסימונים או מהלכים</p>
        <p>🤝 תיקו אם 40 מהלכים עוברים בלי לכידה</p>
      </div>
    </MenuScreen>
  );
}
