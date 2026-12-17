'use client';

import type { HebrewLetterPath } from '@/lib/constants/gameData/hebrewLetterPaths';
import { useLetterCanvas, CANVAS_SIZE, SUCCESS_THRESHOLD } from './useLetterCanvas';

interface Props {
  letter: HebrewLetterPath;
  difficulty: 'guided' | 'free';
  onComplete: (accuracy: number) => void;
}

export default function LetterCanvas({ letter, difficulty, onComplete }: Props) {
  const { canvasRef, done, hasDrawn, accuracy, handlePointerDown, handlePointerMove, handlePointerUp, finish, retry } =
    useLetterCanvas({ letter, difficulty, onComplete });

  return (
    <div className="flex flex-col items-center gap-3">
      <canvas
        role="application"
        aria-label="אזור תרגול כתיבת האות"
        tabIndex={0}
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        className="touch-none rounded-2xl shadow-lg border-2 border-gray-200 bg-white cursor-crosshair"
        // Square at any width: a fixed CSS height with a shrinking width squashed the letter on
        // phones narrower than the canvas (the card leaves ~240px at 320px wide).
        style={{ width: '100%', maxWidth: CANVAS_SIZE, height: 'auto', aspectRatio: '1 / 1' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      />
      {done && (
        <div className={`text-lg font-bold px-5 py-2 rounded-full ${
          accuracy >= SUCCESS_THRESHOLD
            ? 'bg-green-100 text-green-700 border border-green-300'
            : 'bg-orange-100 text-orange-700 border border-orange-300'
        }`}>
          {accuracy >= SUCCESS_THRESHOLD ? '✅ יפה מאוד!' : '💪 נסה שוב!'}
          {' '}{Math.round(accuracy * 100)}%
        </div>
      )}
      {(hasDrawn || done) && (
        <div className="flex gap-2">
          {!done && (
            <button onClick={finish} className="px-4 py-2 rounded-full bg-green-500 hover:bg-green-600 active:scale-95 text-white font-bold transition-all">
              ✅ סיימתי
            </button>
          )}
          {(!done || accuracy < SUCCESS_THRESHOLD) && (
            <button onClick={retry} className="px-4 py-2 rounded-full bg-orange-100 hover:bg-orange-200 active:scale-95 text-orange-700 font-bold transition-all">
              🔄 נסה שוב
            </button>
          )}
        </div>
      )}
    </div>
  );
}
