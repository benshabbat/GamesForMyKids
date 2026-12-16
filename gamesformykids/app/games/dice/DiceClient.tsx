'use client';

import { useDiceGame } from './useDiceGame';
import DiceTypeTabs from './components/DiceTypeTabs';
import DiceCountSelector from './components/DiceCountSelector';
import DiceFaces from './components/DiceFaces';

export default function DiceClient() {
  const { activeType, dice, count, results, rolling, sum, roll, selectType, selectCount } = useDiceGame();

  return (
    <div
      className="min-h-screen flex flex-col items-center py-8 px-4 gap-6"
      style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}
      dir="rtl"
    >
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-white drop-shadow-lg">🎲 קוביה דיגיטלית</h1>
        <p className="text-pink-100 mt-1 text-sm">בחר סוג קוביה וזרוק!</p>
      </div>

      <DiceTypeTabs activeType={activeType} disabled={rolling} onSelect={selectType} />
      <DiceCountSelector count={count} disabled={rolling} onSelect={selectCount} />
      <DiceFaces faces={dice.faces} results={results} rolling={rolling} />

      {sum !== null && results.length > 1 && (
        <div className="bg-white/20 rounded-2xl px-6 py-3 text-white text-center">
          <span className="font-bold">סה״כ: </span>
          <span className="text-2xl font-black">{sum}</span>
        </div>
      )}

      <button
        onClick={roll}
        disabled={rolling}
        className="mt-2 px-10 py-5 rounded-3xl bg-white text-pink-600 font-black text-2xl shadow-xl hover:scale-105 active:scale-95 transition-transform disabled:opacity-50"
      >
        {rolling ? '🎲 ...' : '🎲 זרוק!'}
      </button>

      <p className="text-white/60 text-xs text-center">לחץ על הכפתור או הקש כדי לזרוק</p>
    </div>
  );
}
