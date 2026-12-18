import { LETTER_PICTURE_WORDS } from '@/lib/constants/hebrewWords';

export type PhonicsQuestion = {
  id: number;
  letter: string;
  /** The letter's sound as taught in kindergarten: the letter with kamatz ("בָּ"). */
  syllable: string;
  /** A picture word that starts with the letter; `emoji` shows it. */
  word: string;
  wrongOptions: [string, string, string];
  emoji: string;
};

/**
 * Letters a child cannot tell apart by ear in modern Hebrew. A question never
 * offers one of these as a wrong option for the other, since both would be
 * right answers to "which letter makes this sound?".
 */
export const SAME_SOUND_LETTERS: readonly (readonly [string, string])[] = [
  ['א', 'ע'],
  ['ט', 'ת'],
  ['כ', 'ק'],
  ['כ', 'ח'],
  ['ב', 'ו'],
  ['ס', 'ש'],
];

/** Per letter: its kamatz syllable and three distractors that look or sound close but not the same. */
const PHONICS: Record<string, { syllable: string; wrongOptions: [string, string, string] }> = {
  א: { syllable: 'אָ', wrongOptions: ['ה', 'ח', 'ת'] },
  ב: { syllable: 'בָּ', wrongOptions: ['פ', 'כ', 'מ'] },
  ג: { syllable: 'גָּ', wrongOptions: ['ד', 'ז', 'צ'] },
  ד: { syllable: 'דָּ', wrongOptions: ['ר', 'ג', 'ט'] },
  ה: { syllable: 'הָ', wrongOptions: ['א', 'ע', 'ח'] },
  ו: { syllable: 'וָ', wrongOptions: ['ז', 'נ', 'י'] },
  ז: { syllable: 'זָ', wrongOptions: ['ג', 'ד', 'ס'] },
  ח: { syllable: 'חָ', wrongOptions: ['ת', 'ה', 'א'] },
  ט: { syllable: 'טָ', wrongOptions: ['מ', 'ד', 'פ'] },
  י: { syllable: 'יָ', wrongOptions: ['ו', 'נ', 'ל'] },
  כ: { syllable: 'כָּ', wrongOptions: ['ב', 'ג', 'נ'] },
  ל: { syllable: 'לָ', wrongOptions: ['נ', 'י', 'ו'] },
  מ: { syllable: 'מָ', wrongOptions: ['ב', 'נ', 'ו'] },
  נ: { syllable: 'נָ', wrongOptions: ['מ', 'ל', 'ו'] },
  ס: { syllable: 'סָ', wrongOptions: ['ז', 'צ', 'ט'] },
  ע: { syllable: 'עָ', wrongOptions: ['צ', 'ה', 'ח'] },
  פ: { syllable: 'פָּ', wrongOptions: ['ב', 'כ', 'מ'] },
  צ: { syllable: 'צָ', wrongOptions: ['ס', 'ז', 'ש'] },
  ק: { syllable: 'קָ', wrongOptions: ['ה', 'ג', 'ח'] },
  ר: { syllable: 'רָ', wrongOptions: ['ד', 'ל', 'נ'] },
  ש: { syllable: 'שָׁ', wrongOptions: ['צ', 'ז', 'ע'] },
  ת: { syllable: 'תָּ', wrongOptions: ['ח', 'ד', 'פ'] },
};

// Picture and word come from the shared letter-picture list, so the emoji on
// screen is always the word that is read aloud.
export const PHONICS_QUESTIONS: PhonicsQuestion[] = LETTER_PICTURE_WORDS.map(({ letter, word, emoji }, i) => {
  const phonics = PHONICS[letter];
  if (!phonics) throw new Error(`phonics: no syllable for letter ${letter}`);
  return { id: i + 1, letter, word, emoji, ...phonics };
});

/** What the game reads aloud: the sound, then the picture word ("בָּ, בַּיִת"). */
export const phonicsSpeech = (q: PhonicsQuestion) => `${q.syllable}, ${q.word}`;
