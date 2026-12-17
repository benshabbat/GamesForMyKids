/** The 22 letters of the Hebrew alphabet, in order, without final (sofit) forms. */
export const HEBREW_ALPHABET: readonly string[] = [
  'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ',
  'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת',
];

/** Final (sofit) letter → its regular form; e.g. for "words starting/ending with". */
const SOFIT_TO_REGULAR: Readonly<Record<string, string>> = {
  'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ',
};

/** A letter in its regular form: sofit letters map to their base, anything else is returned as-is. */
export function toRegularLetter(letter: string): string {
  return SOFIT_TO_REGULAR[letter] ?? letter;
}

/**
 * Each letter's name with niqqud, for TTS. Spoken bare, a letter is read unpredictably
 * (ב as "bayit" or not at all, ה as the prefix "ha"), and unpointed names are misread too
 * (אלף as "elef", דלת as "delet"). Speak `hebrewLetterName(letter)` instead of the glyph.
 */
export const HEBREW_LETTER_NAMES = {
  'א': 'אָלֶף', 'ב': 'בֵּית', 'ג': 'גִּימֶל', 'ד': 'דָּלֶת',
  'ה': 'הֵא', 'ו': 'וָו', 'ז': 'זַיִן', 'ח': 'חֵית',
  'ט': 'טֵית', 'י': 'יוֹד', 'כ': 'כַּף', 'ל': 'לָמֶד',
  'מ': 'מֵם', 'נ': 'נוּן', 'ס': 'סָמֶךְ', 'ע': 'עַיִן',
  'פ': 'פֵּא', 'צ': 'צָדִיק', 'ק': 'קוֹף', 'ר': 'רֵישׁ',
  'ש': 'שִׁין', 'ת': 'תָּו',
} as const satisfies Readonly<Record<string, string>>;

/**
 * A letter's spoken name with niqqud: 'ב' → 'בֵּית', and a final form gets its own name,
 * 'ם' → 'מֵם סוֹפִית'. Anything that is not a Hebrew letter is returned unchanged.
 */
export function hebrewLetterName(letter: string): string {
  const regular = toRegularLetter(letter);
  const name = (HEBREW_LETTER_NAMES as Readonly<Record<string, string>>)[regular];
  if (!name) return letter;
  return regular === letter ? name : `${name} סוֹפִית`;
}
