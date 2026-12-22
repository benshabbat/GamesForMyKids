'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useSudoku } from './useSudoku';
import SudokuBoard from './components/SudokuBoard';
import SudokuNumberPad from './components/SudokuNumberPad';
import { GameTutorial } from '@/components/game/GameTutorial';
import { SIZE_CONFIGS, type Size, type Difficulty } from './sudokuLogic';
import MenuScreen from '@/components/game/shared/MenuScreen';
import GameResultCard from '@/components/game/shared/GameResultCard';

const GRADIENT = 'from-sky-100 to-sky-300';
const BUTTON = 'from-sky-600 to-sky-700';

const SIZE_OPTIONS: { value: Size; label: string }[] = [
  { value: 6, label: '6×6 (קליל)' },
  { value: 9, label: '9×9 (קלאסי)' },
];

const DIFFICULTY_OPTIONS: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: 'קל' },
  { value: 'medium', label: 'בינוני' },
  { value: 'hard', label: 'קשה' },
];

const SUDOKU_TUTORIAL = [
  { emoji: '🔢', title: 'משחק הסודוקו', body: 'הלוח מחולק לשורות, עמודות וריבועים. המטרה: למלא כל תא במספר.' },
  { emoji: '🚫', title: 'בלי חזרות', body: 'בכל שורה, בכל עמודה ובכל ריבוע מודגש - כל מספר יכול להופיע פעם אחת בלבד.' },
  { emoji: '💡', title: 'תקועים? יש רמזים', body: 'בחרו תא ולחצו על מספר כדי למלא אותו. אם נתקעתם, כפתור הרמז ימלא תא בשבילכם.' },
];

function MiniBoardPreview({ size }: { size: Size }) {
  const { boxRows, boxCols } = SIZE_CONFIGS[size];
  const cells = Array.from({ length: size * size });
  return (
    <div
      className="grid gap-px bg-gray-700 rounded p-1 mx-auto mb-1 shadow-sm"
      style={{ gridTemplateColumns: `repeat(${size}, 6px)` }}
    >
      {cells.map((_, i) => {
        const r = Math.floor(i / size);
        const c = i % size;
        const shade = (Math.floor(r / boxRows) + Math.floor(c / boxCols)) % 2 === 0
          ? 'bg-white'
          : 'bg-gray-300';
        return <div key={i} className={shade} style={{ width: 6, height: 6 }} />;
      })}
    </div>
  );
}

export default function SudokuClient() {
  const {
    puzzle, given, size, difficulty, boxRows, boxCols, selected, phase, mistakes, hintsLeft, errorCell, lockedCell,
    chooseSetup, selectCell, inputNumber, useHint, reset,
  } = useSudoku();

  const [pickedSize, setPickedSize] = useState<Size>(9);
  const [pickedDifficulty, setPickedDifficulty] = useState<Difficulty>('easy');

  const totalCells = size * size;
  const filledCells = puzzle.reduce((sum, row) => sum + row.filter((v) => v !== 0).length, 0);
  const progressPct = totalCells > 0 ? Math.round((filledCells / totalCells) * 100) : 0;

  const tutorial = <GameTutorial steps={SUDOKU_TUTORIAL} storageKey="gfk_tutorial_sudoku" />;

  if (phase === 'idle') {
    return (
      <>
        {tutorial}
        <MenuScreen
          emoji="🔢"
          title="סודוקו"
          description="מלאו כל שורה, עמודה וריבוע במספרים ללא חזרות!"
          titleColor="text-sky-900 dark:text-sky-200"
          gradientClass={GRADIENT}
          buttonClass={BUTTON}
          startLabel="🚀 התחל משחק"
          onStart={() => chooseSetup(pickedSize, pickedDifficulty)}
        >
          <p className="text-sky-800 dark:text-sky-200 font-bold mb-2">גודל לוח</p>
          <div className="flex gap-2 justify-center mb-4">
            {SIZE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setPickedSize(opt.value)}
                aria-pressed={pickedSize === opt.value}
                className={`px-3 py-2 rounded-xl font-bold transition-colors ${
                  pickedSize === opt.value ? 'bg-sky-700 text-white' : 'bg-sky-100 text-sky-700'
                }`}
              >
                <MiniBoardPreview size={opt.value} />
                {opt.label}
              </button>
            ))}
          </div>

          <p className="text-sky-800 dark:text-sky-200 font-bold mb-2">רמת קושי</p>
          <div className="flex gap-2 justify-center">
            {DIFFICULTY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setPickedDifficulty(opt.value)}
                aria-pressed={pickedDifficulty === opt.value}
                className={`px-3 py-2 rounded-xl font-bold transition-colors ${
                  pickedDifficulty === opt.value ? 'bg-sky-700 text-white' : 'bg-sky-100 text-sky-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </MenuScreen>
      </>
    );
  }

  if (phase === 'won') {
    return (
      <GameResultCard
        emoji="🎉"
        title="כל הכבוד! פתרת את הסודוקו!"
        gradientClass={GRADIENT}
        buttonClass={BUTTON}
        stats={[{ value: mistakes, label: 'טעויות', bgClass: 'bg-sky-50', textClass: 'text-sky-700', labelClass: 'text-sky-800' }]}
        onRestart={() => chooseSetup(size, difficulty)}
        restartLabel="🔁 שוב, אותה רמה"
        secondaryAction={{ label: 'משחק חדש', onClick: reset }}
      />
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-4"
      style={{ background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #7dd3fc 100%)' }}
    >
      {tutorial}

      <h1 className="text-3xl font-bold text-sky-900 mb-1" dir="rtl">🔢 סודוקו</h1>
      <p className="text-sky-700 text-sm mb-4" dir="rtl">מלאו כל שורה, עמודה וריבוע במספרים ללא חזרות!</p>

      {phase === 'generating' && (
        <div className="mt-6 text-center bg-white/90 rounded-2xl p-8 shadow-xl">
          <div className="text-5xl mb-3 animate-spin">🧩</div>
          <p className="text-sky-800 font-bold" dir="rtl">בונים לוח סודוקו...</p>
        </div>
      )}

      {phase === 'playing' && (
        <>
          {/* Wraps onto two rows on narrow phones instead of running off the screen. */}
          <div className="flex flex-wrap justify-center gap-2 mb-3 items-stretch">
            <Link
              href="/"
              className="flex items-center justify-center bg-white/80 rounded-2xl px-3 min-h-11 shadow text-sky-700 font-bold hover:bg-white transition-colors"
              dir="rtl"
            >
              🏠 בית
            </Link>
            <button
              onClick={reset}
              className="flex items-center justify-center bg-white/80 rounded-2xl px-3 min-h-11 shadow text-sky-700 font-bold hover:bg-white transition-colors"
              dir="rtl"
            >
              🔁 תפריט
            </button>
            <div className="bg-white/80 rounded-2xl px-4 py-2 shadow">
              <p className="text-center text-xs text-gray-500 font-medium" dir="rtl">טעויות</p>
              <p className="text-center text-2xl font-bold text-sky-700">{mistakes}</p>
            </div>
            <div className="bg-white/80 rounded-2xl px-4 py-2 shadow min-w-[88px]">
              <p className="text-center text-xs text-gray-500 font-medium" dir="rtl">הושלם</p>
              <p className="text-center text-2xl font-bold text-sky-700">{progressPct}%</p>
            </div>
          </div>

          <SudokuBoard
            puzzle={puzzle}
            given={given}
            size={size}
            boxRows={boxRows}
            boxCols={boxCols}
            selected={selected}
            errorCell={errorCell}
            lockedCell={lockedCell}
            onSelect={selectCell}
          />

          <SudokuNumberPad
            size={size}
            hintsLeft={hintsLeft}
            canPlay
            onInput={inputNumber}
            onHint={useHint}
          />
        </>
      )}
    </div>
  );
}
