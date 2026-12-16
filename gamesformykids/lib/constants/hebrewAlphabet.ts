/** The 22 letters of the Hebrew alphabet, in order, without final (sofit) forms. */
export const HEBREW_ALPHABET: readonly string[] = [
  'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ',
  'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת',
];

/** Final (sofit) letter → its regular form; e.g. for "words starting/ending with". */
export const SOFIT_TO_REGULAR: Readonly<Record<string, string>> = {
  'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ',
};

/** A letter in its regular form: sofit letters map to their base, anything else is returned as-is. */
export function toRegularLetter(letter: string): string {
  return SOFIT_TO_REGULAR[letter] ?? letter;
}
