import { shuffle } from '@/lib/utils';

// ─── Grid geometry ────────────────────────────────────────────────────────────
export const GRID_ROWS = 5;
export const GRID_COLS = 10;

// S-curve path through the 10×5 grid (row, col)
export const PATH: [number, number][] = [
  [0,0],[0,1],[0,2],[0,3],[0,4],
  [1,4],[2,4],[3,4],
  [3,3],[3,2],[3,1],[3,0],
  [4,0],[4,1],[4,2],[4,3],[4,4],[4,5],[4,6],[4,7],[4,8],[4,9],
];
const PATH_SET = new Set(PATH.map(([r, c]) => `${r},${c}`));
export function isOnPath(row: number, col: number) {
  return PATH_SET.has(`${row},${col}`);
}

// ─── Wave data ────────────────────────────────────────────────────────────────
// Each enemy is a real word one letter away from the target word, so the
// child sees look-alike words rather than made-up letter strings.
export const WAVE_DATA = [
  { targetWord: 'שמש', spoken: 'שֶׁמֶשׁ', enemyWords: ['שמן','שמח','שמר','חמש','שמע'] },
  { targetWord: 'כלב', spoken: 'כֶּלֶב', enemyWords: ['חלב','כלה','כלי','שלב','כתב'] },
  { targetWord: 'פרח', spoken: 'פֶּרַח', enemyWords: ['פרה','פרק','קרח','ירח','פרס'] },
  { targetWord: 'גמל', spoken: 'גָּמָל', enemyWords: ['גמר','גמד','נמל','גדל','גיל'] },
  { targetWord: 'ספר', spoken: 'סֵפֶר', enemyWords: ['ספל','ספה','כפר','ספן','סגר'] },
];

// ─── Rules ────────────────────────────────────────────────────────────────────
// The words walk the path to the castle. The child taps the look-alike words to stop them
// and lets the real word through — so reading the word decides every move.
export const START_LIVES = 5;
/** Copies of the real word mixed into each wave. */
export const TARGET_COPIES = 3;
export const POINTS = { zap: 10, home: 10 } as const;

// ─── Types ────────────────────────────────────────────────────────────────────
export type EnemyOutcome = 'zapped' | 'home' | 'mistake' | 'escaped';
export interface Enemy {
  id: number;
  pathIndex: number;
  label: string;
  /** The real word — let it reach the castle. */
  isTarget: boolean;
  /** Set once the word leaves play; it stays on the board for its exit animation. */
  outcome: EnemyOutcome | null;
}
export interface Feedback {
  text: string;
  ok: boolean;
  /** Changes on every event, so the same message twice still re-triggers. */
  seq: number;
}

/** The wave's look-alike words with a few copies of the real word, in random order. */
export function buildWaveWords(waveIndex: number): string[] {
  const data = WAVE_DATA[waveIndex];
  if (!data) return [];
  return shuffle([...data.enemyWords, ...Array<string>(TARGET_COPIES).fill(data.targetWord)]);
}
