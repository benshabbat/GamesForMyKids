/** One drum word. Each entry of `syllables` is ONE spoken syllable (with nikud) = one drum beat. */
type DrumWord = { word: string; syllables: string[] };

export const DRUM_WORDS: DrumWord[] = [
  { word: 'שָׁלוֹם', syllables: ['שָׁ', 'לוֹם'] },
  { word: 'כֶּלֶב', syllables: ['כֶּ', 'לֶב'] },
  { word: 'צִפּוֹר', syllables: ['צִ', 'פּוֹר'] },
  { word: 'אַרְיֵה', syllables: ['אַר', 'יֵה'] },
  { word: 'אַרְנָב', syllables: ['אַר', 'נָב'] },
  { word: 'חָתוּל', syllables: ['חָ', 'תוּל'] },
  { word: 'סֵפֶר', syllables: ['סֵ', 'פֶר'] },
  { word: 'יֶלֶד', syllables: ['יֶ', 'לֶד'] },
  { word: 'שֶׁמֶשׁ', syllables: ['שֶׁ', 'מֶשׁ'] },
  { word: 'יָרֵחַ', syllables: ['יָ', 'רֵחַ'] },
  { word: 'בַּיִת', syllables: ['בַּ', 'יִת'] },
  { word: 'כִּסֵּא', syllables: ['כִּ', 'סֵּא'] },
  { word: 'מַיִם', syllables: ['מַ', 'יִם'] },
  { word: 'פָּרָה', syllables: ['פָּ', 'רָה'] },
  { word: 'גֶּזֶר', syllables: ['גֶּ', 'זֶר'] },
  { word: 'אִמָּא', syllables: ['אִ', 'מָּא'] },
  { word: 'מְכוֹנִית', syllables: ['מְ', 'כוֹ', 'נִית'] },
  { word: 'בָּנָנָה', syllables: ['בָּ', 'נָ', 'נָה'] },
  { word: 'תַּפּוּחַ', syllables: ['תַּ', 'פּוּ', 'חַ'] },
  { word: 'אוֹטוֹבּוּס', syllables: ['אוֹ', 'טוֹ', 'בּוּס'] },
  { word: 'שׁוֹקוֹלָד', syllables: ['שׁוֹ', 'קוֹ', 'לָד'] },
];

export const WORDS_PER_GAME = 8;
export const BEAT_INTERVAL_MS = 700;
export const FALL_DURATION_MS = 1400;
export const HIT_FRAC = 0.73;
export const PERFECT_WINDOW = 160;
export const GOOD_WINDOW = 340;

/**
 * A beat counts as missed once a tap could no longer score "good" on it. Timed against the beat,
 * not by how far the circle has fallen: the old "40px below the line" rule ran out 150-240ms after
 * the beat (sooner on taller screens), so a late tap inside the good window was scored a miss and
 * the child was told "too early" (for the next circle).
 */
export function isBeatMissed(nowMs: number, perfectTimeMs: number): boolean {
  return nowMs - perfectTimeMs > GOOD_WINDOW;
}
export const CIRCLE_R = 36;
/** Points for a perfect beat — the best possible score of a word is syllables x this. */
export const PERFECT_POINTS = 30;
export const GOOD_POINTS = 15;

export type BeatCircle = {
  id: number; label: string; y: number; vy: number; perfectTimeMs: number;
  tapped: boolean; missed: boolean; ripple: number; rippleOk: boolean;
};
export type BeatScore = 'perfect' | 'good' | 'miss';
export type TapFeedback = { text: string; ok: boolean };

export const CIRCLE_COLORS = ['#f43f5e', '#f97316', '#eab308', '#22c55e', '#0ea5e9', '#8b5cf6'];
