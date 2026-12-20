import { INGREDIENTS } from './cookingData';

/** The counted noun, singular or plural: "ביצה" / "ביצים", "כף שמן" / "כפות שמן". */
export function ingredientLabel(key: string, count: number): string {
  const ing = INGREDIENTS[key];
  if (!ing) return key;
  return count > 1 ? ing.many : ing.one;
}

/** Stand-alone number ("עוד שתיים!", "עוד שלושה!"). */
export function countWord(n: number, fem = false): string {
  const words = fem
    ? ['', 'אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש']
    : ['', 'אחד', 'שניים', 'שלושה', 'ארבעה', 'חמישה'];
  return words[n] ?? String(n);
}

/** Number + noun with gender agreement: "ביצה אחת", "שתי ביצים", "שני מלפפונים". */
export function amountPhrase(key: string, count: number): string {
  const ing = INGREDIENTS[key];
  if (!ing) return `${count} ${key}`;
  if (count === 1) return `${ing.one} ${ing.fem ? 'אחת' : 'אחד'}`;
  const before = ing.fem
    ? ['', 'אחת', 'שתי', 'שלוש', 'ארבע', 'חמש']
    : ['', 'אחד', 'שני', 'שלושה', 'ארבעה', 'חמישה'];
  return `${before[count] ?? count} ${ing.many}`;
}

// Speech only: TTS mispronounces bare Hebrew, but the displayed text stays plain
// (and pinned by tests), so the spoken phrases go through this word-level nikud map.
const SPEECH_NIKUD: Record<string, string> = {
  'ביצה': 'בֵּיצָה', 'ביצים': 'בֵּיצִים', 'עגבנייה': 'עַגְבָנִיָּה', 'עגבניות': 'עַגְבָנִיּוֹת',
  'פרוסת': 'פְּרוּסַת', 'פרוסות': 'פְּרוּסוֹת', 'גבינה': 'גְּבִינָה', 'כוס': 'כּוֹס', 'כוסות': 'כּוֹסוֹת',
  'קמח': 'קֶמַח', 'קוביית': 'קוּבִיַּת', 'קוביות': 'קוּבִיּוֹת', 'שוקולד': 'שׁוֹקוֹלָד', 'כף': 'כַּף',
  'כפות': 'כַּפּוֹת', 'חמאה': 'חֶמְאָה', 'מלפפון': 'מְלָפְפוֹן', 'מלפפונים': 'מְלָפְפוֹנִים',
  'בצל': 'בָּצָל', 'בצלים': 'בְּצָלִים', 'פלפל': 'פִּלְפֵּל', 'פלפלים': 'פִּלְפֵּלִים', 'שמן': 'שֶׁמֶן',
  'לחם': 'לֶחֶם', 'עלה': 'עָלֶה', 'עלי': 'עֲלֵי', 'חסה': 'חַסָּה', 'חלב': 'חָלָב', 'כדור': 'כַּדּוּר',
  'כדורי': 'כַּדּוּרֵי', 'בצק': 'בָּצֵק', 'רוטב': 'רֹטֶב', 'סוכר': 'סֻכָּר',
  'אחת': 'אַחַת', 'אחד': 'אֶחָד', 'שתיים': 'שְׁתַּיִם', 'שניים': 'שְׁנַיִם', 'שלושה': 'שְׁלוֹשָׁה',
  'ארבעה': 'אַרְבָּעָה', 'חמישה': 'חֲמִשָּׁה', 'שלוש': 'שָׁלוֹשׁ', 'ארבע': 'אַרְבַּע', 'חמש': 'חָמֵשׁ',
  'שתי': 'שְׁתֵּי', 'שני': 'שְׁנֵי',
  'פיצה': 'פִּיצָה', 'עוגת': 'עוּגַת', 'סלט': 'סָלָט', 'ירקות': 'יְרָקוֹת', 'שקשוקה': 'שַׁקְשׁוּקָה',
  'לביבות': 'לְבִיבוֹת', 'כריך': 'כָּרִיךְ',
};

/** Adds nikud to each known word of a spoken phrase; unknown words pass through. */
export function withNikud(text: string): string {
  return text.split(' ').map((w) => SPEECH_NIKUD[w] ?? w).join(' ');
}
