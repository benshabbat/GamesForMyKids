'use client';

import { useDamkaStore } from '../damkaStore';
import { isDark } from '../damkaLogic';

export default function DamkaBoard() {
  const board      = useDamkaStore((s) => s.board);
  const selected   = useDamkaStore((s) => s.selected);
  const validMoves = useDamkaStore((s) => s.validMoves);
  const selectCell  = useDamkaStore((s) => s.selectCell);

  const validDests   = new Set(validMoves.map(m => `${m.to.row},${m.to.col}`));
  const captureDests = new Set(validMoves.filter(m => m.captures.length > 0).map(m => `${m.to.row},${m.to.col}`));

  return (
    // Left to right like a real board, so the corner square on each player's right is light.
    <div dir="ltr" className="border-4 border-amber-700 rounded-xl overflow-hidden shadow-2xl">
      {board.map((row, r) => (
        <div key={r} className="flex">
          {row.map((cell, c) => {
            const key     = `${r},${c}`;
            const isLight = !isDark(r, c);
            const isSel   = selected?.row === r && selected?.col === c;
            const isValid = validDests.has(key);
            const isCapture = captureDests.has(key);

            let bg = isLight ? 'bg-amber-100' : 'bg-amber-800';
            if (isSel)          bg = 'bg-yellow-400';
            else if (isCapture) bg = 'bg-red-500/70';
            else if (isValid)   bg = 'bg-green-500/70';

            return (
              <div
                key={c}
                onClick={() => selectCell({ row: r, col: c })}
                className={`size-[min(2.75rem,calc((100vw_-_3rem)/8))] sm:size-12 flex items-center justify-center cursor-pointer ${bg} transition-colors`}
              >
                {cell.color && (
                  <div className={[
                    'size-4/5 sm:size-9 rounded-full flex items-center justify-center text-lg font-bold shadow-md border-2',
                    cell.color === 'player'
                      ? 'bg-red-500 border-red-300 text-white'
                      : 'bg-gray-100 border-gray-400 text-gray-800',
                    isSel ? 'ring-4 ring-yellow-300 scale-110' : '',
                  ].join(' ')}>
                    {cell.isKing ? '♔' : ''}
                  </div>
                )}
                {isValid && !cell.color && (
                  <div className={`w-3 h-3 rounded-full ${isCapture ? 'bg-red-400' : 'bg-green-400'} opacity-80`} />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
