"use client";

import { useBubbleGame } from '../hooks/useBubbleGame';
import BubbleStartScreen from './BubbleStartScreen';
import Bubble from './Bubble';

export default function BubbleGame() {
  const { gameContainerRef, stopGame, handleBubblePop, startGame, isPlaying, score, level, poppedCount, bubbles } = useBubbleGame();

  if (!isPlaying) {
    return <BubbleStartScreen startGame={startGame} />;
  }

  return (
    <div 
      ref={gameContainerRef}
      className="min-h-screen relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #87CEEB 0%, #98D8E8 25%, #ADD8E6 50%, #B0E0E6 75%, #E0F6FF 100%)',
      }}
    >
      {/* שורת כותרת: עצירה, כותרת וניקוד — בזרימה רגילה כדי שלא יחפפו במסך צר */}
      <header className="relative z-20 p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="w-full sm:w-auto sm:flex-1 sm:order-2 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-purple-800">🧼 משחק הבועות</h1>
          <p className="text-base sm:text-lg text-purple-600">ניקוד: {score} | רמה: {level}</p>
        </div>
        <button
          onClick={stopGame}
          className="sm:order-1 shrink-0 px-5 py-2.5 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-colors shadow-lg"
        >
          עצור משחק
        </button>
        <div className="sm:order-3 shrink-0 bg-white/80 rounded-2xl px-3 py-1.5 shadow-lg text-center">
          <div className="text-sm sm:text-lg font-bold text-blue-800">בועות שפוצצו:</div>
          <div className="text-xl sm:text-2xl font-bold text-blue-600">{poppedCount}</div>
        </div>
      </header>

      {/* אזור המשחק */}
      <div className="absolute inset-0 pointer-events-none">
        {bubbles.map((bubble) => (
          <div key={bubble.id} className="pointer-events-auto">
            <Bubble
              id={bubble.id}
              x={bubble.x}
              y={bubble.y}
              size={bubble.size}
              color={bubble.color}
              speed={bubble.speed}
              frequency={bubble.frequency}
              onPop={handleBubblePop}
            />
          </div>
        ))}
      </div>

      {/* הוראות משחק */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none w-max max-w-[90%]">
        <div className="bg-yellow-100 border-2 border-yellow-300 rounded-lg p-3 text-center">
          <p className="text-yellow-800 font-semibold">💡 לחצו על הבועות כדי לפוצץ אותן!</p>
        </div>
      </div>

      {/* אפקטים ויזואליים נוספים */}
      <div className="absolute inset-0 pointer-events-none">
        {/* עננים מאחורה */}
        <div className="absolute top-10 left-10 w-20 h-12 bg-white/40 rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-10 bg-white/30 rounded-full"></div>
        <div className="absolute top-20 left-1/2 w-24 h-14 bg-white/35 rounded-full"></div>

        {/* ציפורים קטנות */}
        <div className="absolute top-16 right-1/4 text-white/60">🐦</div>
        <div className="absolute top-40 left-1/3 text-white/60">🐦</div>
      </div>
    </div>
  );
}
