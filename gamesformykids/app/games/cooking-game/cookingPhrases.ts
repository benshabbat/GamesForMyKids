import { wordNikudMap, type HebrewWord } from '@/lib/constants/hebrewWords';
import { stripNikud } from '@/lib/utils/hebrewText';
import { countNoun, numberWord } from '@/lib/utils/speech/hebrewCount';
import { INGREDIENTS } from './cookingData';

/** The counted noun, singular or plural: "ביצה" / "ביצים", "כף שמן" / "כפות שמן". */
export function ingredientLabel(key: string, count: number): string {
  const ing = INGREDIENTS[key];
  if (!ing) return key;
  return count > 1 ? ing.many : ing.one;
}

/** A recipe step asks for 1–5 of an ingredient. */
const MAX_COUNT = 5;
const inRange = (n: number): boolean => Number.isInteger(n) && n >= 1 && n <= MAX_COUNT;

// The number words come from the shared spoken tables. On screen they are plain, and where
// dropping the nikud leaves the short spelling they take the full one (שְׁתַּיִם → שתיים).
const FULL_SPELLING: Record<string, string> = { 'שתים': 'שתיים', 'שנים': 'שניים', 'חמשה': 'חמישה' };
const plain = (pointed: string): string =>
  stripNikud(pointed).split(' ').map((w) => FULL_SPELLING[w] ?? w).join(' ');

/** Stand-alone number ("עוד שתיים!", "עוד שלושה!"). */
export function countWord(n: number, fem = false): string {
  return inRange(n) ? plain(numberWord(n, fem)!) : String(n);
}

/** Number + noun with gender agreement: "ביצה אחת", "שתי ביצים", "שני מלפפונים". */
export function amountPhrase(key: string, count: number): string {
  const ing = INGREDIENTS[key];
  if (!ing) return `${count} ${key}`;
  if (!inRange(count)) return `${count} ${ing.many}`;
  return plain(countNoun(count, { one: ing.one, many: ing.many, feminine: ing.fem }));
}

/** Plain → pointed for every number word countWord and amountPhrase can show. */
const NUMBER_NIKUD: Record<string, string> = {};
for (let n = 1; n <= MAX_COUNT; n++) {
  for (const feminine of [false, true]) {
    // The stand-alone word ("עוד שתיים") and the one beside a noun ("שתי ביצים", "ביצה אחת").
    const pointed = [numberWord(n, feminine)!, ...countNoun(n, { one: '', many: '', feminine }).split(' ')];
    for (const word of pointed) if (word) NUMBER_NIKUD[plain(word)] = word;
  }
}

// Speech only: TTS mispronounces bare Hebrew, but the displayed text stays plain
// (and pinned by tests), so the spoken phrases go through this word-level nikud map.
const SPEECH_WORDS: HebrewWord[] = [
  'ביצה', 'ביצים', 'עגבנייה', 'עגבניות', 'פרוסת', 'פרוסות', 'גבינה', 'כוס', 'כוסות',
  'קמח', 'קוביית', 'קוביות', 'שוקולד', 'כף', 'כפות', 'חמאה', 'מלפפון', 'מלפפונים',
  'בצל', 'בצלים', 'פלפל', 'פלפלים', 'שמן', 'לחם', 'עלה', 'עלי', 'חסה', 'חלב', 'כדור',
  'כדורי', 'בצק', 'רוטב', 'סוכר',
  'פיצה', 'עוגת', 'סלט', 'ירקות', 'שקשוקה', 'לביבות', 'כריך',
];
const SPEECH_NIKUD: Record<string, string> = { ...wordNikudMap(SPEECH_WORDS), ...NUMBER_NIKUD };

/** Adds nikud to each known word of a spoken phrase; unknown words pass through. */
export function withNikud(text: string): string {
  return text.split(' ').map((w) => SPEECH_NIKUD[w] ?? w).join(' ');
}
