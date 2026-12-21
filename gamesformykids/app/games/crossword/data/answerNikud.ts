import { wordNikudMap, type HebrewWord } from '@/lib/constants/hebrewWords';

// Every crossword answer. The grid needs the plain letters, so the answers in puzzles.ts
// stay bare and TTS reads them through ANSWER_NIKUD.
const ANSWERS: HebrewWord[] = [
  'כבש', 'ברווז', 'דבורה', 'נחש', 'צב', 'חמור', 'זברה', 'שזיף', 'זית', 'קיווי', 'תמר',
  'מלון', 'תות', 'לימון', 'תכלת', 'כתום', 'אדום', 'כחול', 'ורוד', 'חום', 'לבן', 'עוגה',
  'גבינה', 'פסטה', 'חלב', 'תירס', 'ביצה', 'כיסא', 'עיפרון', 'כיתה', 'הפסקה', 'ספר', 'מורה',
  'אצבע', 'אוזן', 'צוואר', 'רגל', 'עין', 'יד', 'לב', 'בטן', 'לשון', 'פסח', 'חלה', 'סביבון',
  'לולב', 'מצה', 'נר', 'רעשן', 'דשא', 'אבן', 'ברק', 'קשת', 'ענן', 'נהר', 'יער', 'עץ',
  'גביע', 'יוגה', 'שער', 'גלישה', 'גול', 'ריצה', 'קפיצה', 'מטוס', 'מכונית', 'טיל', 'סירה',
  'רכב', 'כבאית',
];

/** Spoken form (with nikud) of every crossword answer. */
export const ANSWER_NIKUD = wordNikudMap(ANSWERS);
