import { hebrewLetterName } from '@/lib/constants/hebrewAlphabet';

const LETTER = '\u05D0-\u05EA';
// Nikud, geresh/gershayim, quotes and hyphens: a letter next to one is part of a word, an
// abbreviation or a prefix ("ה-10", "ג'"), not a letter named on its own.
const ATTACHED = `${LETTER}\\u0591-\\u05C7'"\\u05F3\\u05F4\\-\\u05BE`;
const LONE_LETTER = new RegExp(`(?<![${ATTACHED}])[${LETTER}](?![${ATTACHED}])`, 'g');
// "בין ד לו": the second letter carries the prefix ל, so it is not on its own.
const BETWEEN_LETTERS = new RegExp(`בין ([${LETTER}]) ל([${LETTER}])(?![${ATTACHED}])`, 'g');

/**
 * A question as it should be heard: every letter that stands on its own is said by its name
 * ("מה האות שאחרי ג?" → "מה האות שאחרי גִּימֶל?"). Spoken bare, a letter is read unpredictably
 * or not at all (see HEBREW_LETTER_NAMES).
 */
export function nameLoneLetters(text: string): string {
  return text
    .replace(BETWEEN_LETTERS, (_, a: string, b: string) => `בֵּין ${hebrewLetterName(a)} לְ${hebrewLetterName(b)}`)
    .replace(LONE_LETTER, (letter) => hebrewLetterName(letter));
}
