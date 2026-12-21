/**
 * Spoken Hebrew counts ("שְׁלוֹשָׁה תַּפּוּחִים", "שָׁלוֹשׁ סֻכָּרִיּוֹת") for TTS.
 * A bare digit makes the speech engine guess the gender and read "1 תפוחים";
 * this gives the right number form for the noun, with nikud, for 0–99.
 * The one place the number words are written — games import `numberWord` / `countNoun`.
 */

export interface CountableNoun {
  /** Singular with nikud, used for one: "תַּפּוּחַ אֶחָד". */
  one: string;
  /** Plural with nikud. */
  many: string;
  feminine: boolean;
}

// Index = number; 1 and 2 are the stand-alone forms (countNoun puts its own around a noun).
const MASCULINE = [
  'אֶפֶס', 'אֶחָד', 'שְׁנַיִם', 'שְׁלוֹשָׁה', 'אַרְבָּעָה', 'חֲמִשָּׁה', 'שִׁשָּׁה', 'שִׁבְעָה', 'שְׁמוֹנָה', 'תִּשְׁעָה', 'עֲשָׂרָה',
  'אַחַד עָשָׂר', 'שְׁנֵים עָשָׂר', 'שְׁלוֹשָׁה עָשָׂר', 'אַרְבָּעָה עָשָׂר', 'חֲמִשָּׁה עָשָׂר',
  'שִׁשָּׁה עָשָׂר', 'שִׁבְעָה עָשָׂר', 'שְׁמוֹנָה עָשָׂר', 'תִּשְׁעָה עָשָׂר',
] as const;

const FEMININE = [
  'אֶפֶס', 'אַחַת', 'שְׁתַּיִם', 'שָׁלוֹשׁ', 'אַרְבַּע', 'חָמֵשׁ', 'שֵׁשׁ', 'שֶׁבַע', 'שְׁמוֹנֶה', 'תֵּשַׁע', 'עֶשֶׂר',
  'אַחַת עֶשְׂרֵה', 'שְׁתֵּים עֶשְׂרֵה', 'שְׁלוֹשׁ עֶשְׂרֵה', 'אַרְבַּע עֶשְׂרֵה', 'חֲמֵשׁ עֶשְׂרֵה',
  'שֵׁשׁ עֶשְׂרֵה', 'שְׁבַע עֶשְׂרֵה', 'שְׁמוֹנֶה עֶשְׂרֵה', 'תְּשַׁע עֶשְׂרֵה',
] as const;

const TENS = ['', '', 'עֶשְׂרִים', 'שְׁלוֹשִׁים', 'אַרְבָּעִים', 'חֲמִשִּׁים', 'שִׁשִּׁים', 'שִׁבְעִים', 'שְׁמוֹנִים', 'תִּשְׁעִים'] as const;

// "and N" after the tens, with the vowel the ו takes before each word.
const AND_MASCULINE = ['', 'וְאֶחָד', 'וּשְׁנַיִם', 'וּשְׁלוֹשָׁה', 'וְאַרְבָּעָה', 'וַחֲמִשָּׁה', 'וְשִׁשָּׁה', 'וְשִׁבְעָה', 'וּשְׁמוֹנָה', 'וְתִשְׁעָה'] as const;
const AND_FEMININE = ['', 'וְאַחַת', 'וּשְׁתַּיִם', 'וְשָׁלוֹשׁ', 'וְאַרְבַּע', 'וְחָמֵשׁ', 'וְשֵׁשׁ', 'וְשֶׁבַע', 'וּשְׁמוֹנֶה', 'וְתֵשַׁע'] as const;

/**
 * A number on its own — counting, a step, a score — with nikud: "שְׁנַיִם" / "שְׁתַּיִם".
 * `feminine` picks the form (counting aloud uses the feminine one). Undefined outside 0–99.
 */
export function numberWord(n: number, feminine: boolean): string | undefined {
  if (!Number.isInteger(n) || n < 0 || n > 99) return undefined;
  if (n < 20) return (feminine ? FEMININE : MASCULINE)[n];
  const tens = TENS[Math.floor(n / 10)];
  const unit = n % 10;
  return unit === 0 ? tens : `${tens} ${(feminine ? AND_FEMININE : AND_MASCULINE)[unit]}`;
}

/** "n nouns" as spoken Hebrew. Outside 0–99 it falls back to the digit. */
export function countNoun(n: number, noun: CountableNoun): string {
  if (n === 1) return `${noun.one} ${numberWord(1, noun.feminine)}`;
  if (n === 2) return `${noun.feminine ? 'שְׁתֵּי' : 'שְׁנֵי'} ${noun.many}`;
  return `${numberWord(n, noun.feminine) ?? n} ${noun.many}`;
}
