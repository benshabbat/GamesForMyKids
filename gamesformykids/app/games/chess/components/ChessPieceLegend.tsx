'use client';

const PIECES = [
  { sym: '♙', name: 'רגלי', rule: 'קדימה, תוקף באלכסון' },
  { sym: '♞', name: 'פרש',  rule: 'קפיצת L' },
  { sym: '♝', name: 'רץ',   rule: 'אלכסונים' },
  { sym: '♜', name: 'צריח', rule: 'קוים ישרים' },
  { sym: '♛', name: 'מלכה', rule: 'כל כיוון' },
  { sym: '♚', name: 'מלך',  rule: 'צעד אחד' },
];

export default function ChessPieceLegend() {
  return (
    <div className="bg-amber-50 dark:bg-gray-700 rounded-2xl p-4 w-full text-start">
      <p className="font-bold text-gray-700 dark:text-gray-200 mb-2 text-sm">כללי הכלים:</p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-600 dark:text-gray-300">
        {PIECES.map(({ sym, name, rule }) => (
          <p key={name}>{sym} {name} — {rule}</p>
        ))}
      </div>
      <p className="mt-2 text-gray-500 dark:text-gray-400 text-xs">🏰 רוקד: מלך זז 2 שלבים כשניתן</p>
    </div>
  );
}
