import { ALL_LETTERS } from './basicData/letters';

// Normalized waypoint coordinates: [x, y] where 0,0 = top-left, 100,100 = bottom-right
// Each letter may have 1-2 strokes (arrays of waypoints)
// The first point of the first stroke is the start point shown to the child

export interface HebrewLetterPath {
  char: string;
  name: string;         // e.g. 'אָלֶף'
  sound: string;        // what TTS speaks — the same as name
  color: string;        // Tailwind background gradient
  strokes: Array<Array<[number, number]>>;
}

// The glyph's spoken name comes from the letters deck, so tracing and the letters game say the same name.
function tracedLetter(char: string, color: string, strokes: HebrewLetterPath['strokes']): HebrewLetterPath {
  const name = ALL_LETTERS.find((letter) => letter.hebrew === char)?.hebrewNikud;
  if (!name) throw new Error(`No letter named "${char}" in the letters deck`);
  return { char, name, sound: name, color, strokes };
}

export const HEBREW_LETTER_PATHS: HebrewLetterPath[] = [
  tracedLetter('א', 'from-red-400 to-red-600', [
    [[65, 15], [50, 50], [35, 85]],
    [[15, 32], [50, 50], [80, 68]],
  ]),
  tracedLetter('ב', 'from-orange-400 to-orange-600', [
    [[70, 18], [28, 18], [28, 82], [70, 82]],
  ]),
  tracedLetter('ג', 'from-yellow-400 to-yellow-600', [
    [[52, 12], [52, 78], [70, 92]],
  ]),
  tracedLetter('ד', 'from-green-400 to-green-600', [
    [[28, 22], [70, 22], [70, 85]],
  ]),
  tracedLetter('ה', 'from-teal-400 to-teal-600', [
    [[28, 22], [28, 55]],
    [[70, 22], [28, 22], [70, 22], [70, 85]],
  ]),
  tracedLetter('ו', 'from-cyan-400 to-cyan-600', [
    [[50, 12], [50, 88]],
  ]),
  tracedLetter('ז', 'from-blue-400 to-blue-600', [
    [[28, 16], [70, 16], [55, 88]],
  ]),
  tracedLetter('ח', 'from-indigo-400 to-indigo-600', [
    [[22, 85], [22, 18], [78, 18], [78, 85]],
  ]),
  tracedLetter('ט', 'from-violet-400 to-violet-600', [
    [[72, 22], [28, 22], [28, 80], [72, 80], [72, 32], [60, 20]],
  ]),
  tracedLetter('י', 'from-purple-400 to-purple-600', [
    [[50, 20], [52, 42]],
  ]),
  tracedLetter('כ', 'from-pink-400 to-pink-600', [
    [[70, 18], [28, 18], [28, 82]],
  ]),
  tracedLetter('ל', 'from-rose-400 to-rose-600', [
    [[50, 82], [50, 28], [35, 10]],
  ]),
  tracedLetter('מ', 'from-red-400 to-red-600', [
    [[68, 18], [32, 18], [32, 82], [68, 82], [68, 18]],
  ]),
  tracedLetter('נ', 'from-orange-400 to-orange-600', [
    [[50, 18], [50, 72], [65, 85]],
  ]),
  tracedLetter('ס', 'from-amber-400 to-amber-600', [
    [[65, 22], [35, 22], [20, 50], [35, 80], [65, 80], [80, 50], [65, 22]],
  ]),
  tracedLetter('ע', 'from-lime-400 to-lime-600', [
    [[28, 22], [50, 78], [72, 22]],
  ]),
  tracedLetter('פ', 'from-emerald-400 to-emerald-600', [
    [[65, 60], [72, 22], [28, 22], [28, 60], [52, 70]],
  ]),
  tracedLetter('צ', 'from-sky-400 to-sky-600', [
    [[28, 22], [50, 58], [72, 22]],
    [[50, 58], [50, 82], [68, 92]],
  ]),
  tracedLetter('ק', 'from-blue-400 to-blue-600', [
    [[28, 75], [28, 22], [70, 22], [70, 90]],
  ]),
  tracedLetter('ר', 'from-violet-400 to-violet-600', [
    [[28, 22], [70, 22], [70, 85]],
  ]),
  tracedLetter('ש', 'from-fuchsia-400 to-fuchsia-600', [
    [[25, 14], [50, 32], [50, 85]],
    [[50, 32], [75, 14]],
  ]),
  tracedLetter('ת', 'from-pink-400 to-pink-600', [
    [[28, 85], [28, 22], [70, 22], [70, 85]],
    [[28, 85], [42, 92]],
  ]),
];
