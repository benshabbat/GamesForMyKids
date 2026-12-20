'use client';

export const HEBREW_KEYBOARD_ROWS = [
  ['ק', 'ר', 'א', 'ט', 'ו', 'ן', 'ם', 'פ'],
  ['ש', 'ד', 'ג', 'כ', 'ע', 'י', 'ח', 'ל', 'ך', 'ף'],
  ['ז', 'ס', 'ב', 'ה', 'נ', 'מ', 'צ', 'ת', 'ץ'],
] as const;

interface Props {
  onKey: (letter: string) => void;
  targetLetter: string;
}

export default function HebrewKeyboard({ onKey, targetLetter }: Props) {
  return (
    // Left-to-right like the physical keyboard, so ק sits where the child's own ק key is.
    <div dir="ltr" className="mt-4 flex flex-col gap-1 sm:gap-1.5 items-center select-none w-full">
      {HEBREW_KEYBOARD_ROWS.map((row, rowIdx) => (
        <div key={rowIdx} className="flex gap-1 sm:gap-1.5 justify-center w-full">
          {row.map((letter) => {
            const isTarget = letter === targetLetter;
            return (
              <button
                key={letter}
                onClick={() => onKey(letter)}
                className={`
                  flex-1 min-w-0 max-w-10 h-11 rounded-lg text-base font-bold
                  border-2 transition-all duration-100 active:scale-90
                  ${isTarget
                    ? 'bg-blue-500 border-blue-600 text-white shadow-md shadow-blue-300'
                    : 'bg-white border-gray-300 text-gray-800 hover:bg-indigo-50 hover:border-indigo-300'
                  }
                `}
                aria-label={`אות ${letter}`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
