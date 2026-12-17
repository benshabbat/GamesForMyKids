'use client';

import GameMenuCard from '@/components/game/shared/GameMenuCard';
import { DifficultyPicker } from '@/components/game/shared/DifficultyPicker';
import { useDamkaStore } from '../damkaStore';

export default function DamkaMenuScreen() {
  const playerScore   = useDamkaStore((s) => s.playerScore);
  const computerScore = useDamkaStore((s) => s.computerScore);
  const startGame     = useDamkaStore((s) => s.startGame);

  return (
    <GameMenuCard
      emoji="♟️"
      title="דמקה"
      description="משחק הדמקה הקלאסי נגד המחשב!"
      gradientClass="from-amber-900 to-stone-950"
      buttonClass="from-amber-400 to-amber-500"
      onStart={startGame}
      startLabel="🎮 התחל משחק"
    >
      {(playerScore > 0 || computerScore > 0) && (
        <div className="flex justify-center gap-6 text-gray-700 text-lg font-semibold mb-2">
          <span>🔴 אתה: {playerScore}</span>
          <span>⚪ מחשב: {computerScore}</span>
        </div>
      )}
      <DifficultyPicker />
      <div className="bg-amber-50 rounded-2xl p-4 text-gray-600 text-sm space-y-1">
        <p className="font-bold text-gray-700 mb-2">כללים:</p>
        <p>🔴 האסימונים שלך = אדום (מלמטה↑)</p>
        <p>⚪ המחשב = לבן (מלמעלה↓)</p>
        <p>👑 הגע לצד השני להפוך למלך (זז בכל כיוון)</p>
        <p>⚡ חובה לקפוץ כשיש הזדמנות!</p>
        <p>🏆 נצח כשלמחשב אין אסימונים או מהלכים</p>
        <p>🤝 תיקו אם 40 מהלכים עוברים בלי לכידה</p>
      </div>
    </GameMenuCard>
  );
}
