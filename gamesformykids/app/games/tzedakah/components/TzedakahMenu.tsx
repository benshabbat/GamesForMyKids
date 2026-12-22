'use client';
import MenuScreen, { MenuRules } from '@/components/game/shared/MenuScreen';
import { useTzedakahStore } from '../tzedakahStore';

export default function TzedakahMenu() {
  const isMobile  = useTzedakahStore((s) => s.isMobile);
  const startGame = useTzedakahStore((s) => s.startGame);

  return (
    <MenuScreen
      emoji="🪙"
      title="משחק קופת הצדקה"
      description="עזרו לתרום ולעשות מעשים טובים!"
      titleColor="text-purple-800 dark:text-purple-200"
      gradientClass="from-sky-100 via-blue-100 to-indigo-200"
      buttonClass="from-green-700 to-emerald-700"
      startLabel="🎮 התחל משחק!"
      onStart={startGame}
    >
      <div className="bg-purple-50 dark:bg-gray-700/50 rounded-2xl p-4 mb-3">
        <p className="font-bold text-purple-800 dark:text-purple-200 mb-1">💝 למה חשובה צדקה?</p>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
          צדקה היא מצווה חשובה שמלמדת אותנו לעזור לאחרים ולחלוק מהטוב שלנו.
          במשחק הזה אתם עוזרים לאסוף מטבעות לקופת הצדקה ולומדים על חשיבות הנתינה והעזרה לזולת.
        </p>
        <div className="flex justify-center gap-4 mt-2 text-xl" aria-hidden="true">
          <span>🤝</span>
          <span>❤️</span>
          <span>🌟</span>
        </div>
      </div>
      <MenuRules
        accentClass="bg-sky-50"
        items={[
          `🎯 ${isMobile ? 'גע והזז את האצבע לתפיסת מטבעות!' : 'הזז את העכבר כדי לתפוס מטבעות!'}`,
          '🪙 כל מטבע = 10 נקודות',
        ]}
      />
    </MenuScreen>
  );
}
