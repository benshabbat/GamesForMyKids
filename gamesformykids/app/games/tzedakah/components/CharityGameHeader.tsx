'use client';
import { useTzedakahStore } from '../tzedakahStore';
import { StatBox } from '@/components/game/shared/StatBox';

export default function CharityGameHeader() {
  const score          = useTzedakahStore((s) => s.score);
  const gameTime       = useTzedakahStore((s) => s.gameTime);
  const collectedCoins = useTzedakahStore((s) => s.collectedCoins);
  const isMobile       = useTzedakahStore((s) => s.isMobile);
  const gameStarted    = useTzedakahStore((s) => s.gameStarted);

  return (
    <>
      {/* כותרת מעוצבת */}
      <div className={`text-center ${isMobile ? 'mb-2' : 'mb-6'}`}>
        <h1 className={`font-black flex items-center justify-center gap-2 ${
          isMobile ? 'text-2xl mb-1' : 'text-5xl mb-2'
        }`}>
          {/* emoji outside the bg-clip-text span: clipped emoji render invisible */}
          <span aria-hidden="true">🪙</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 drop-shadow-lg">
            משחק קופת הצדקה
          </span>
          <span aria-hidden="true">🪙</span>
        </h1>
        <p className={`text-purple-700 font-semibold ${isMobile ? 'text-sm' : 'text-xl'}`}>
          {isMobile && gameStarted ? 'גע והזז את האצבע לתפיסת מטבעות! 🪙 = 10 נקודות' : 'עזרו לתרום ולעשות מעשים טובים!'}
        </p>
      </div>

      {/* הסבר על המשחק */}
      {!isMobile && (
      <div className="mt-6 mb-3 text-center">
        <div className={`bg-white/80 backdrop-blur-sm rounded-2xl mx-auto shadow-xl border-2 border-purple-200 ${
          isMobile ? 'p-4 max-w-sm' : 'p-6 max-w-2xl'
        }`}>
          <div className={isMobile ? 'text-xl mb-2' : 'text-2xl mb-3'}>💝</div>
          <h3 className={`font-bold text-purple-800 mb-3 ${isMobile ? 'text-lg' : 'text-xl'}`}>
            למה חשובה צדקה?
          </h3>
          <p className={`text-gray-700 leading-relaxed ${isMobile ? 'text-sm' : 'text-base'}`}>
            צדקה היא מצווה חשובה שמלמדת אותנו לעזור לאחרים ולחלוק מהטוב שלנו.
            במשחק הזה אתם עוזרים לאסוף מטבעות לקופת הצדקה ולומדים על חשיבות הנתינה והעזרה לזולת.
          </p>
          <div className={`flex justify-center gap-4 mt-4 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
            <span>🤝</span>
            <span>❤️</span>
            <span>🌟</span>
          </div>
        </div>
      </div>
      )}

      {/* לוח תוצאות מעוצב */}
      <div className={`flex justify-center ${isMobile ? 'mb-2' : 'mb-6'}`}>
        <div className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-yellow-300 ${
          isMobile ? 'p-2' : 'p-6'
        }`}>
          <div className={`flex items-center justify-center ${isMobile ? 'gap-4' : 'gap-8'}`}>
            <StatBox
              value={score}
              label="💰 ניקוד"
              bgClass="bg-transparent"
              textClass={`font-bold text-blue-600 ${isMobile ? 'text-2xl' : 'text-3xl'}`}
              labelClass={`font-semibold text-gray-600 ${isMobile ? 'text-xs' : 'text-sm'}`}
            />
            <div className={`bg-gray-300 ${isMobile ? 'w-px h-8' : 'w-px h-12'}`}></div>
            <StatBox
              value={gameTime}
              label="⏰ זמן"
              bgClass="bg-transparent"
              textClass={`font-bold text-red-500 ${isMobile ? 'text-2xl' : 'text-3xl'}`}
              labelClass={`font-semibold text-gray-600 ${isMobile ? 'text-xs' : 'text-sm'}`}
            />
            <div className={`bg-gray-300 ${isMobile ? 'w-px h-8' : 'w-px h-12'}`}></div>
            <StatBox
              value={collectedCoins}
              label="🪙 מטבעות"
              bgClass="bg-transparent"
              textClass={`font-bold text-green-600 ${isMobile ? 'text-2xl' : 'text-3xl'}`}
              labelClass={`font-semibold text-gray-600 ${isMobile ? 'text-xs' : 'text-sm'}`}
            />
          </div>
        </div>
      </div>
    </>
  );
}
