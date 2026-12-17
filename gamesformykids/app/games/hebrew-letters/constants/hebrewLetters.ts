import { HEBREW_LETTER_NAMES } from '@/lib/constants/hebrewAlphabet';

type AlphabetLetter = keyof typeof HEBREW_LETTER_NAMES;

/** The letter's shared name without niqqud, for display: 'בֵּית' → 'בית'. */
const displayName = (letter: AlphabetLetter): string =>
  HEBREW_LETTER_NAMES[letter].replace(/[\u0591-\u05C7]/g, '');

export interface HebrewLetter {
  letter: string;
  name: string;
  /** The letter's name as displayed. */
  pronunciation: string;
  /** The name with niqqud, for TTS only (from the shared HEBREW_LETTER_NAMES): unpointed, אלף is read "elef", בית "bayit", דלת "delet". */
  pronunciationNikud: string;
  examples: string[];
  finalForm?: string;
  description: string;
  order: number;
}

export const hebrewLetters: HebrewLetter[] = [
  {
    letter: 'א',
    name: 'alef',
    pronunciation: displayName('א'),
    pronunciationNikud: HEBREW_LETTER_NAMES['א'],
    examples: ['אבא', 'אמא', 'אריה', 'אוטובוס'],
    description: 'האות הראשונה באלפבית העברי. האות א היא אות שקטה.',
    order: 1
  },
  {
    letter: 'ב',
    name: 'bet',
    pronunciation: displayName('ב'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ב'],
    examples: ['בית', 'בננה', 'ברווז', 'בובה'],
    description: 'האות השנייה באלפבית. יכולה להיות עם או בלי דגש.',
    order: 2
  },
  {
    letter: 'ג',
    name: 'gimel',
    pronunciation: displayName('ג'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ג'],
    examples: ['גמל', 'גיטרה', 'גלידה', 'גן'],
    description: 'האות השלישית באלפבית. נשמעת כמו G באנגלית.',
    order: 3
  },
  {
    letter: 'ד',
    name: 'dalet',
    pronunciation: displayName('ד'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ד'],
    examples: ['דלת', 'דג', 'דובי', 'דבש'],
    description: 'האות הרביעית באלפבית. נשמעת כמו D באנגלית.',
    order: 4
  },
  {
    letter: 'ה',
    name: 'he',
    pronunciation: displayName('ה'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ה'],
    examples: ['הר', 'היפופוטם', 'המבורגר', 'הגה'],
    description: 'האות החמישית באלפבית. נשמעת כמו H באנגלית.',
    order: 5
  },
  {
    letter: 'ו',
    name: 'vav',
    pronunciation: displayName('ו'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ו'],
    examples: ['ורד', 'וילון', 'ויטמין', 'וופל'],
    description: 'האות השישית באלפבית. יכולה להיות עיצור או תנועה.',
    order: 6
  },
  {
    letter: 'ז',
    name: 'zayin',
    pronunciation: displayName('ז'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ז'],
    examples: ['זברה', 'זית', 'זהב', 'זכוכית'],
    description: 'האות השביעית באלפבית. נשמעת כמו Z באנגלית.',
    order: 7
  },
  {
    letter: 'ח',
    name: 'het',
    pronunciation: displayName('ח'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ח'],
    examples: ['חתול', 'חלב', 'חם', 'חלון'],
    description: 'האות השמינית באלפבית. צליל גרוני ייחודי לעברית.',
    order: 8
  },
  {
    letter: 'ט',
    name: 'tet',
    pronunciation: displayName('ט'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ט'],
    examples: ['טלפון', 'טבעת', 'טיגריס', 'טוב'],
    description: 'האות התשיעית באלפבית. נשמעת כמו T באנגלית.',
    order: 9
  },
  {
    letter: 'י',
    name: 'yud',
    pronunciation: displayName('י'),
    pronunciationNikud: HEBREW_LETTER_NAMES['י'],
    examples: ['יד', 'ילד', 'יער', 'יפה'],
    description: 'האות העשירית באלפבית. האות הקטנה ביותר.',
    order: 10
  },
  {
    letter: 'כ',
    name: 'kaf',
    pronunciation: displayName('כ'),
    pronunciationNikud: HEBREW_LETTER_NAMES['כ'],
    examples: ['כלב', 'כוכב', 'כסא', 'כדור'],
    finalForm: 'ך',
    description: 'האות האחת עשרה באלפבית. יש לה צורה סופית.',
    order: 11
  },
  {
    letter: 'ל',
    name: 'lamed',
    pronunciation: displayName('ל'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ל'],
    examples: ['לב', 'לחם', 'ליצן', 'לבנה'],
    description: 'האות השתיים עשרה באלפבית. האות הגבוהה ביותר.',
    order: 12
  },
  {
    letter: 'מ',
    name: 'mem',
    pronunciation: displayName('מ'),
    pronunciationNikud: HEBREW_LETTER_NAMES['מ'],
    examples: ['מים', 'מכונית', 'מוזיקה', 'מתנה'],
    finalForm: 'ם',
    description: 'האות השלוש עשרה באלפבית. יש לה צורה סופית.',
    order: 13
  },
  {
    letter: 'נ',
    name: 'nun',
    pronunciation: displayName('נ'),
    pronunciationNikud: HEBREW_LETTER_NAMES['נ'],
    examples: ['נחש', 'נר', 'נעל', 'נהר'],
    finalForm: 'ן',
    description: 'האות הארבע עשרה באלפבית. יש לה צורה סופית.',
    order: 14
  },
  {
    letter: 'ס',
    name: 'samech',
    pronunciation: displayName('ס'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ס'],
    examples: ['סוס', 'ספר', 'סלט', 'סבא'],
    description: 'האות החמש עשרה באלפבית. צורה עגולה וסגורה.',
    order: 15
  },
  {
    letter: 'ע',
    name: 'ayin',
    pronunciation: displayName('ע'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ע'],
    examples: ['עין', 'עץ', 'עכבר', 'עוגה'],
    description: 'האות השש עשרה באלפבית. צליל גרוני ייחודי.',
    order: 16
  },
  {
    letter: 'פ',
    name: 'pe',
    pronunciation: displayName('פ'),
    pronunciationNikud: HEBREW_LETTER_NAMES['פ'],
    examples: ['פיל', 'פרח', 'פיצה', 'פנס'],
    finalForm: 'ף',
    description: 'האות השבע עשרה באלפבית. יש לה צורה סופית.',
    order: 17
  },
  {
    letter: 'צ',
    name: 'tsadi',
    pronunciation: displayName('צ'),
    pronunciationNikud: HEBREW_LETTER_NAMES['צ'],
    examples: ['צב', 'צבע', 'צחוק', 'ציפור'],
    finalForm: 'ץ',
    description: 'האות השמונה עשרה באלפבית. יש לה צורה סופית.',
    order: 18
  },
  {
    letter: 'ק',
    name: 'quf',
    pronunciation: displayName('ק'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ק'],
    examples: ['קוף', 'קפה', 'קיץ', 'קשת'],
    description: 'האות התשע עשרה באלפבית. נשמעת כמו K באנגלית.',
    order: 19
  },
  {
    letter: 'ר',
    name: 'resh',
    pronunciation: displayName('ר'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ר'],
    examples: ['רכבת', 'רגל', 'רוח', 'רחוב'],
    description: 'האות העשרים באלפבית. נשמעת כמו R באנגלית.',
    order: 20
  },
  {
    letter: 'ש',
    name: 'shin',
    pronunciation: displayName('ש'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ש'],
    examples: ['שמש', 'שולחן', 'שמלה', 'שיר'],
    description: 'האות העשרים ואחת באלפבית. נשמעת כמו Sh באנגלית.',
    order: 21
  },
  {
    letter: 'ת',
    name: 'tav',
    pronunciation: displayName('ת'),
    pronunciationNikud: HEBREW_LETTER_NAMES['ת'],
    examples: ['תפוח', 'תנין', 'תיק', 'תמונה'],
    description: 'האות האחרונה באלפבית העברי. נשמעת כמו T באנגלית.',
    order: 22
  }
];

export const TOTAL_HEBREW_LETTERS = hebrewLetters.length;
