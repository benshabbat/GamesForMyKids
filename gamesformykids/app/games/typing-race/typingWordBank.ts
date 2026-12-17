import { wordNikudMap, type HebrewWord } from '@/lib/constants/hebrewWords';

// Plain words: they drive keystroke-by-keystroke typing and must stay unpointed.
export const TYPING_WORDS_BY_LEVEL = {
  easy: [
    'יד', 'עין', 'דג', 'ים', 'הר', 'עץ', 'שמש', 'ירח',
    'כלב', 'חתול', 'ספר', 'עט', 'בית', 'לחם', 'חלב', 'אוכל',
    'מים', 'אוזן', 'שן', 'לב', 'כוס', 'ספינה', 'פרח', 'ילד',
    'גזר', 'דלת', 'נמר', 'גמל', 'קוף', 'ינשוף',
  ],
  medium: [
    'ארנב', 'פרפר', 'ילדה', 'מטבח', 'חלון', 'תפוח', 'ביצה',
    'אריה', 'כריש', 'נשר', 'מלכה', 'תמנון', 'ספרייה',
    'דובדבן', 'ינשוף', 'תרנגול', 'אבטיח', 'ענבים', 'שקדים',
    'דגים', 'כוכב', 'ירקות', 'פירות', 'צבעים', 'מספרים',
    'צלחת', 'מזלג', 'כפית', 'קערה', 'כריות',
  ],
  hard: [
    'תרנגול', 'דולפין', 'תמרור', 'אמבטיה', 'מכונית',
    'ספרייה', 'מסעדה', 'מחברת', 'גלידה', 'כיתה',
    'מחשב', 'טלפון', 'מקרר', 'מזגן', 'מקלדת',
    'מיקרוגל', 'אנציקלופדיה', 'אוניברסיטה', 'מדפסת',
    'דינוזאור', 'טירנוזאורוס', 'טריצרטופס', 'מטרייה', 'שוקולד',
  ],
} as const satisfies Record<string, readonly HebrewWord[]>;

export type TypingLevel = keyof typeof TYPING_WORDS_BY_LEVEL;

/** Niqqud form of each word above, for TTS only. */
export const TYPING_WORD_PRONUNCIATIONS = wordNikudMap(Object.values(TYPING_WORDS_BY_LEVEL).flat());
