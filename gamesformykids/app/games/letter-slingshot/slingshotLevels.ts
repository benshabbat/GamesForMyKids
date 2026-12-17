import { LETTER_PICTURE_WORDS } from '@/lib/constants/hebrewWords';

export type Level = { letter: string; correct: string; wrong: [string, string] };

/** The two wrong-answer words shown for each letter. */
const WRONG_WORDS: Readonly<Record<string, [string, string]>> = {
  'א': ['כֶּלֶב', 'סֵפֶר'],
  'ב': ['יֶלֶד', 'מְכוֹנִית'],
  'ג': ['פִּיל', 'כֶּלֶב'],
  'ד': ['יָרֵחַ', 'שֶׁמֶשׁ'],
  'ה': ['יָם', 'כֶּלֶב'],
  'ו': ['כֶּלֶב', 'סֵפֶר'],
  'ז': ['אַרְנָב', 'חָתוּל'],
  'ח': ['סֵפֶר', 'פִּיל'],
  'ט': ['פָּרָה', 'סֵפֶר'],
  'י': ['שֶׁמֶשׁ', 'כּוֹכָב'],
  'כ': ['דָּג', 'אַרְנָב'],
  'ל': ['יָדַיִם', 'כֶּלֶב'],
  'מ': ['אוֹטוֹבּוּס', 'רַכֶּבֶת'],
  'נ': ['חָתוּל', 'כֶּלֶב'],
  'ס': ['חֲמוֹר', 'פָּרָה'],
  'ע': ['פֶּרַח', 'שֶׁמֶשׁ'],
  'פ': ['גָּמָל', 'אַרְנָב'],
  'צ': ['נָחָשׁ', 'כֶּלֶב'],
  'ק': ['פִּיל', 'בַּיִת'],
  'ר': ['מְכוֹנִית', 'אוֹטוֹבּוּס'],
  'ש': ['יָרֵחַ', 'כּוֹכָב'],
  'ת': ['סֵפֶר', 'כֶּלֶב'],
};

/** One level per letter: hit the letter's picture word, not the two wrong ones. */
export const LEVELS: Level[] = LETTER_PICTURE_WORDS.map(({ letter, word }) => ({
  letter,
  correct: word,
  wrong: WRONG_WORDS[letter]!,
}));

export const LEVELS_PER_GAME = 8;
