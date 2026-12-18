/** Letters in every word of each level — the menu labels are built from this, so they cannot drift. */
export const MAZE_WORD_LENGTH = { easy: 3, medium: 4, hard: 5 } as const;

export const MAZE_WORDS = {
  easy:   ['כלב', 'שמש', 'ספר', 'דגל', 'שקל', 'פיל', 'דוב', 'גמל', 'ענן', 'קוף'],
  medium: ['ילדה', 'חתול', 'כוכב', 'תפוח', 'כדור', 'עוגה', 'אריה', 'ארנב'],
  hard:   ['תמונה', 'ילדים', 'כלבים', 'ציפור', 'שולחן', 'דבורה', 'גלידה'],
} as const;

export type MazeDifficulty = keyof typeof MAZE_WORDS;

/** Each maze word with niqqud, for TTS only (bare Hebrew is mispronounced). Never use for grid/letter logic. */
export const MAZE_WORD_NIKUD: Readonly<Record<string, string>> = {
  'כלב': 'כֶּלֶב', 'שמש': 'שֶׁמֶשׁ', 'ספר': 'סֵפֶר', 'דגל': 'דֶּגֶל', 'שקל': 'שֶׁקֶל',
  'פיל': 'פִּיל', 'דוב': 'דֹּב', 'גמל': 'גָּמָל', 'ענן': 'עָנָן', 'קוף': 'קוֹף',
  'ילדה': 'יַלְדָּה', 'חתול': 'חָתוּל', 'כוכב': 'כּוֹכָב', 'תפוח': 'תַּפּוּחַ',
  'כדור': 'כַּדּוּר', 'עוגה': 'עוּגָה', 'אריה': 'אַרְיֵה', 'ארנב': 'אַרְנָב',
  'תמונה': 'תְּמוּנָה', 'ילדים': 'יְלָדִים', 'כלבים': 'כְּלָבִים', 'ציפור': 'צִפּוֹר',
  'שולחן': 'שֻׁלְחָן', 'דבורה': 'דְּבוֹרָה', 'גלידה': 'גְּלִידָה',
};
