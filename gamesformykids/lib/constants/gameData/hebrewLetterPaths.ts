import { hebrewLetterName } from '@/lib/constants/hebrewAlphabet';

// Normalized waypoint coordinates: [x, y] where 0,0 = top-left, 100,100 = bottom-right — as the
// letter is printed, not mirrored: ב כ פ open to the left, the feet of ג נ point left.
// Each letter may have 1-2 strokes (arrays of waypoints)
// The first point of the first stroke is the start point shown to the child

export interface HebrewLetterPath {
  char: string;
  name: string;         // e.g. 'אָלֶף'
  sound: string;        // what TTS speaks — the same as name
  color: string;        // Tailwind background gradient
  strokes: Array<Array<[number, number]>>;
}

// The glyph's spoken name comes from the shared alphabet, so every letter game says the same name.
function tracedLetter(char: string, color: string, strokes: HebrewLetterPath['strokes']): HebrewLetterPath {
  const name = hebrewLetterName(char);
  return { char, name, sound: name, color, strokes };
}

export const HEBREW_LETTER_PATHS: HebrewLetterPath[] = [
  tracedLetter('א', 'from-red-400 to-red-600', [
    [[65, 15], [50, 50], [35, 85]],
    [[15, 32], [50, 50], [80, 68]],
  ]),
  tracedLetter('ב', 'from-orange-400 to-orange-600', [
    [[30, 18], [70, 18], [70, 82]],
    [[82, 82], [52, 82], [22, 82]],
  ]),
  tracedLetter('ג', 'from-yellow-400 to-yellow-600', [
    [[50, 12], [50, 78], [32, 92]],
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
    [[30, 18], [58, 18], [72, 32], [72, 68], [58, 82], [30, 82]],
  ]),
  tracedLetter('ל', 'from-rose-400 to-rose-600', [
    [[50, 82], [50, 28], [35, 10]],
  ]),
  tracedLetter('מ', 'from-red-400 to-red-600', [
    [[30, 18], [22, 82]],
    [[30, 18], [70, 18], [72, 82], [42, 82]],
  ]),
  tracedLetter('נ', 'from-orange-400 to-orange-600', [
    [[44, 18], [60, 18], [60, 82], [32, 82]],
  ]),
  tracedLetter('ס', 'from-amber-400 to-amber-600', [
    [[65, 22], [35, 22], [20, 50], [35, 80], [65, 80], [80, 50], [65, 22]],
  ]),
  tracedLetter('ע', 'from-lime-400 to-lime-600', [
    [[28, 22], [50, 78], [72, 22]],
  ]),
  tracedLetter('פ', 'from-emerald-400 to-emerald-600', [
    [[32, 46], [32, 18], [60, 18], [72, 30], [72, 70], [60, 82], [28, 82]],
  ]),
  tracedLetter('צ', 'from-sky-400 to-sky-600', [
    [[28, 18], [64, 72], [64, 82], [24, 82]],
    [[72, 18], [60, 32], [48, 46]],
  ]),
  tracedLetter('ק', 'from-blue-400 to-blue-600', [
    [[28, 22], [72, 22], [72, 70]],
    [[32, 42], [32, 70], [32, 96]],
  ]),
  tracedLetter('ר', 'from-violet-400 to-violet-600', [
    [[28, 22], [70, 22], [70, 85]],
  ]),
  tracedLetter('ש', 'from-fuchsia-400 to-fuchsia-600', [
    [[22, 18], [30, 82], [70, 82], [78, 18]],
    [[50, 20], [54, 44], [58, 68]],
  ]),
  tracedLetter('ת', 'from-pink-400 to-pink-600', [
    [[28, 85], [28, 22], [70, 22], [70, 85]],
    [[28, 85], [35, 88], [42, 92]],
  ]),
];
