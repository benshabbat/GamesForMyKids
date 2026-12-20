const NIKUD = /[\u0591-\u05C7]/g;

/** The word without nikud or cantillation marks (בָּלוֹן → בלון). */
export function stripNikud(text: string): string {
  return text.replace(NIKUD, '');
}
