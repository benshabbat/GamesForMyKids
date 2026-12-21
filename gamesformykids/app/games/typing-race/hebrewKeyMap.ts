/**
 * Physical key → Hebrew letter on the standard Israeli layout (SI-1452).
 * Keyed by KeyboardEvent.code, so a child whose computer is still on the
 * English layout gets the Hebrew letter printed on the key they pressed.
 */
const CODE_TO_HEBREW: Readonly<Record<string, string>> = {
  KeyE: 'ק', KeyR: 'ר', KeyT: 'א', KeyY: 'ט', KeyU: 'ו', KeyI: 'ן', KeyO: 'ם', KeyP: 'פ',
  KeyA: 'ש', KeyS: 'ד', KeyD: 'ג', KeyF: 'כ', KeyG: 'ע', KeyH: 'י', KeyJ: 'ח', KeyK: 'ל', KeyL: 'ך', Semicolon: 'ף',
  KeyZ: 'ז', KeyX: 'ס', KeyC: 'ב', KeyV: 'ה', KeyB: 'נ', KeyN: 'מ', KeyM: 'צ', Comma: 'ת', Period: 'ץ',
};

const HEBREW_LETTER = /^[\u05D0-\u05EA]$/;

/** The Hebrew letter a key press means, or null for any other key. */
export function hebrewLetterFromKey(e: Pick<KeyboardEvent, 'key' | 'code'>): string | null {
  if (HEBREW_LETTER.test(e.key)) return e.key;
  return CODE_TO_HEBREW[e.code] ?? null;
}
