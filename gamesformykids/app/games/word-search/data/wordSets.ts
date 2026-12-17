import { wordNikudMap, type HebrewWord } from '@/lib/constants/hebrewWords';

export type WordSet = {
  name: string;
  emoji: string;
  /** Plain words, used for grid placement. */
  words: HebrewWord[];
};

export const WORD_SETS: WordSet[] = [
  { name: 'חיות', emoji: '🦁', words: ['כלב', 'חתול', 'ארנב', 'פרה', 'סוס', 'גמל', 'אריה', 'פיל'] },
  { name: 'פירות', emoji: '🍎', words: ['תפוח', 'בננה', 'תות', 'ענב', 'מלון', 'אגס', 'ליים', 'רימון'] },
  { name: 'ירקות', emoji: '🥕', words: ['גזר', 'עגבנייה', 'מלפפון', 'חסה', 'בצל', 'שום', 'קישוא', 'כרוב'] },
  { name: 'צבעים', emoji: '🎨', words: ['אדום', 'כחול', 'ירוק', 'צהוב', 'כתום', 'ורוד', 'סגול', 'לבן'] },
  { name: 'ספורט', emoji: '⚽', words: ['כדורגל', 'שחייה', 'ריצה', 'טניס', 'גלישה', 'קפיצה', 'היאבקות', 'גולף'] },
  { name: 'בית', emoji: '🏠', words: ['שולחן', 'כיסא', 'מיטה', 'ארון', 'מטבח', 'חלון', 'דלת', 'ספה'] },
  { name: 'בגדים', emoji: '👕', words: ['חולצה', 'מכנסיים', 'נעליים', 'כובע', 'מעיל', 'שמלה', 'גרביים', 'צעיף'] },
  { name: 'משפחה', emoji: '👨‍👩‍👧', words: ['אמא', 'אבא', 'סבתא', 'סבא', 'אחות', 'אח', 'דוד', 'דודה'] },
];

// Niqqud form of each word above, for speakHebrew() only — never for grid/letter logic.
export const WORD_PRONUNCIATIONS = wordNikudMap(WORD_SETS.flatMap((set) => set.words));
