const NIKUD = /[\u0591-\u05C7]/g;

/** The word without nikud or cantillation marks (בָּלוֹן → בלון). */
export function stripNikud(text: string): string {
  return text.replace(NIKUD, '');
}

/** How "n things" is written: the phrase for one, an optional dual for two, and the plural noun. */
export interface CountWords { one: string; two?: string; many: string }

/**
 * "יום אחד", "יומיים", "3 ימים" for display: Hebrew never writes "1 ימים", and nouns that
 * have a dual form (יומיים, שבועיים, שעתיים) use it for two. For speech, use `countNoun`.
 */
export function countLabel(n: number, words: CountWords): string {
  if (n === 1) return words.one;
  if (n === 2 && words.two) return words.two;
  return `${n} ${words.many}`;
}

/** "a ו-b": "ו" joins a word directly ("שעה ודקה אחת") and takes a hyphen before a digit ("ו-5 דקות"). */
export function joinWithAnd(left: string, right: string): string {
  return `${left} ${/^\d/.test(right) ? 'ו-' : 'ו'}${right}`;
}
