/**
 * Hebrew words shared by the word and letter games.
 *
 * A word's niqqud is a fact about the word, not about the game that uses it, so it is written
 * once here and each game builds its own TTS map from its own word list with `wordNikudMap`.
 */

/**
 * Niqqud (vowel-pointed) form of each plain word used by the word games, for TTS only.
 * Keyed by the plain word the game shows and checks letter by letter — never use the pointed
 * form for gameplay logic, only for speakHebrew(). Sorted alphabetically.
 */
export const HEBREW_WORD_NIKUD = {
  'אבא': 'אַבָּא', 'אבטיח': 'אֲבַטִּיחַ', 'אגס': 'אַגָּס', 'אדום': 'אָדֹם', 'אוזן': 'אֹזֶן',
  'אוכל': 'אֹכֶל', 'אוניברסיטה': 'אוּנִיבֶרְסִיטָה', 'אח': 'אָח', 'אחות': 'אָחוֹת',
  'אמא': 'אִמָּא', 'אמבטיה': 'אַמְבַּטְיָה', 'אנציקלופדיה': 'אֶנְצִיקְלוֹפֶּדְיָה',
  'ארון': 'אָרוֹן', 'אריה': 'אַרְיֵה', 'ארנב': 'אַרְנָב',
  'ביצה': 'בֵּיצָה', 'בית': 'בַּיִת', 'בננה': 'בָּנָנָה', 'בצל': 'בָּצָל',
  'גולף': 'גּוֹלְף', 'גזר': 'גֶּזֶר', 'גלידה': 'גְּלִידָה', 'גלישה': 'גְּלִישָׁה',
  'גמל': 'גָּמָל', 'גרביים': 'גַּרְבַּיִים',
  'דב': 'דֹּב', 'דג': 'דָּג', 'דגים': 'דָּגִים', 'דובדבן': 'דֻּבְדְּבָן', 'דוד': 'דּוֹד',
  'דודה': 'דּוֹדָה', 'דולפין': 'דּוֹלְפִין', 'דינוזאור': 'דִּינוֹזָאוּר', 'דלת': 'דֶּלֶת',
  'היאבקות': 'הֵאָבְקוּת', 'הר': 'הַר',
  'ורוד': 'וָרֹד',
  'חולצה': 'חֻלְצָה', 'חלב': 'חָלָב', 'חלון': 'חַלּוֹן', 'חסה': 'חַסָּה', 'חתול': 'חָתוּל',
  'טירנוזאורוס': 'טִירָנוֹזָאוּרוּס', 'טלפון': 'טֶלֶפוֹן', 'טניס': 'טֶנִיס',
  'טריצרטופס': 'טְרִיצֶרָטוֹפְּס',
  'יד': 'יָד', 'ילד': 'יֶלֶד', 'ילדה': 'יַלְדָּה', 'ים': 'יָם', 'ינשוף': 'יַנְשׁוּף',
  'ירוק': 'יָרֹק', 'ירח': 'יָרֵחַ', 'ירקות': 'יְרָקוֹת',
  'כדורגל': 'כַּדּוּרֶגֶל', 'כובע': 'כּוֹבַע', 'כוכב': 'כּוֹכָב', 'כוס': 'כּוֹס',
  'כחול': 'כָּחֹל', 'כיסא': 'כִּסֵּא', 'כיתה': 'כִּתָּה', 'כלב': 'כֶּלֶב', 'כפית': 'כַּפִּית',
  'כרוב': 'כְּרוּב', 'כריות': 'כָּרִיּוֹת', 'כריש': 'כָּרִישׁ', 'כתום': 'כָּתֹם',
  'לב': 'לֵב', 'לבן': 'לָבָן', 'לחם': 'לֶחֶם', 'ליים': 'לַיְים',
  'מדפסת': 'מַדְפֶּסֶת', 'מזגן': 'מַזְגָּן', 'מזלג': 'מַזְלֵג', 'מחברת': 'מַחְבֶּרֶת',
  'מחשב': 'מַחְשֵׁב', 'מטבח': 'מִטְבָּח', 'מטרייה': 'מִטְרִיָּה', 'מיטה': 'מִטָּה',
  'מים': 'מַיִם', 'מיקרוגל': 'מִיקְרוֹגַל', 'מכונית': 'מְכוֹנִית', 'מכנסיים': 'מִכְנָסַיִים',
  'מלון': 'מֵלוֹן', 'מלכה': 'מַלְכָּה', 'מלפפון': 'מְלָפְפוֹן', 'מסעדה': 'מִסְעָדָה',
  'מספרים': 'מִסְפָּרִים', 'מעיל': 'מְעִיל', 'מקלדת': 'מִקְלֶדֶת', 'מקרר': 'מְקָרֵר',
  'נמר': 'נָמֵר', 'נעליים': 'נַעֲלַיִים', 'נשר': 'נֶשֶׁר',
  'סבא': 'סַבָּא', 'סבתא': 'סַבְתָּא', 'סגול': 'סָגֹל', 'סוס': 'סוּס', 'ספה': 'סַפָּה',
  'ספינה': 'סְפִינָה', 'ספר': 'סֵפֶר', 'ספרייה': 'סִפְרִיָּה',
  'עגבנייה': 'עַגְבָנִיָּה', 'עט': 'עֵט', 'עין': 'עַיִן', 'ענב': 'עֵנָב', 'ענבים': 'עֲנָבִים',
  'ענן': 'עָנָן', 'עץ': 'עֵץ',
  'פיל': 'פִּיל', 'פירות': 'פֵּירוֹת', 'פרה': 'פָּרָה', 'פרח': 'פֶּרַח', 'פרפר': 'פַּרְפַּר',
  'צבעים': 'צְבָעִים', 'צהוב': 'צָהֹב', 'צלחת': 'צַלַּחַת', 'צעיף': 'צָעִיף',
  'קוף': 'קוֹף', 'קישוא': 'קִישׁוּא', 'קערה': 'קְעָרָה', 'קפיצה': 'קְפִיצָה',
  'רימון': 'רִמּוֹן', 'ריצה': 'רִיצָה',
  'שולחן': 'שֻׁלְחָן', 'שום': 'שׁוּם', 'שוקולד': 'שׁוֹקוֹלָד', 'שחייה': 'שְׂחִיָּה',
  'שלום': 'שָׁלוֹם', 'שמלה': 'שִׂמְלָה', 'שמש': 'שֶׁמֶשׁ', 'שן': 'שֵׁן', 'שקדים': 'שְׁקֵדִים',
  'תות': 'תּוּת', 'תמנון': 'תַּמָּנוּן', 'תמרור': 'תַּמְרוּר', 'תפוח': 'תַּפּוּחַ',
  'תרנגול': 'תַּרְנְגוֹל',
} as const satisfies Readonly<Record<string, string>>;

/** A plain word that has an entry in HEBREW_WORD_NIKUD. */
export type HebrewWord = keyof typeof HEBREW_WORD_NIKUD;

/**
 * Plain word → niqqud form for exactly the given words, in their order (a repeated word once).
 * Typing a game's word list as `HebrewWord[]` makes a word without niqqud a compile error.
 */
export function wordNikudMap(words: Iterable<HebrewWord>): Record<string, string> {
  return Object.fromEntries(Array.from(words, (word) => [word, HEBREW_WORD_NIKUD[word]]));
}

export interface LetterPictureWord {
  letter: string;
  /** Starts with `letter`; with niqqud, since it is both shown and spoken. */
  word: string;
  emoji: string;
}

/** One picture word for each letter of HEBREW_ALPHABET, in alphabet order. */
export const LETTER_PICTURE_WORDS: LetterPictureWord[] = [
  { letter: 'א', word: 'אַרְיֵה', emoji: '🦁' },
  { letter: 'ב', word: 'בַּיִת', emoji: '🏠' },
  { letter: 'ג', word: 'גָּמָל', emoji: '🐪' },
  { letter: 'ד', word: 'דָּג', emoji: '🐟' },
  { letter: 'ה', word: 'הַר', emoji: '⛰️' },
  { letter: 'ו', word: 'וֶרֶד', emoji: '🌹' },
  { letter: 'ז', word: 'זְאֵב', emoji: '🐺' },
  { letter: 'ח', word: 'חָתוּל', emoji: '🐱' },
  { letter: 'ט', word: 'טָלֶה', emoji: '🐑' },
  { letter: 'י', word: 'יָרֵחַ', emoji: '🌙' },
  { letter: 'כ', word: 'כֶּלֶב', emoji: '🐶' },
  { letter: 'ל', word: 'לֵב', emoji: '❤️' },
  { letter: 'מ', word: 'מְכוֹנִית', emoji: '🚗' },
  { letter: 'נ', word: 'נָחָשׁ', emoji: '🐍' },
  { letter: 'ס', word: 'סוּס', emoji: '🐴' },
  { letter: 'ע', word: 'עֵץ', emoji: '🌳' },
  { letter: 'פ', word: 'פִּיל', emoji: '🐘' },
  { letter: 'צ', word: 'צָב', emoji: '🐢' },
  { letter: 'ק', word: 'קוֹף', emoji: '🐒' },
  { letter: 'ר', word: 'רַכֶּבֶת', emoji: '🚂' },
  { letter: 'ש', word: 'שֶׁמֶשׁ', emoji: '☀️' },
  { letter: 'ת', word: 'תַּפּוּחַ', emoji: '🍎' },
];
