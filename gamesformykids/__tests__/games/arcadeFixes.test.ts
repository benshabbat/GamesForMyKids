import { describe, it, expect } from 'vitest';
import { medalFor, percentOf } from '@/lib/utils/arcadeMedal';
import { snapToGrid, mkGrid, colsInRow } from '@/app/games/letter-bubble-shooter/bubbleShooterGrid';
import { COLS, GRID_ROWS, BOARD_W } from '@/app/games/letter-bubble-shooter/bubbleShooterConstants';
import { DRUM_WORDS } from '@/app/games/syllable-drums/drumsConstants';
import { CANNON_QUESTIONS } from '@/app/games/answer-cannon/cannonQuestions';
import { LEVELS } from '@/app/games/letter-slingshot/slingshotLevels';
import { boxLayout, BOX_W } from '@/app/games/letter-slingshot/slingshotConstants';
import { useSimonStore } from '@/app/games/simon/simonStore';

describe('arcadeMedal', () => {
  it('picks gold/silver/bronze by percentage', () => {
    expect(medalFor(100)).toBe('🥇');
    expect(medalFor(80)).toBe('🥇');
    expect(medalFor(60)).toBe('🥈');
    expect(medalFor(59)).toBe('🥉');
    expect(medalFor(50, 50)).toBe('🥈');
  });
  it('percentOf is clamped and safe on zero', () => {
    expect(percentOf(1, 0)).toBe(0);
    expect(percentOf(5, 4)).toBe(100);
    expect(percentOf(1, 3)).toBe(33);
  });
});

describe('bubble shooter grid', () => {
  it('never snaps to the phantom last cell of an odd row', () => {
    const grid: (string | null)[][] = Array.from({ length: GRID_ROWS }, () => Array<string | null>(COLS).fill(null));
    // Fill every real cell of rows 0..2 so only phantom cells / lower rows are free.
    for (let r = 0; r < 3; r++) for (let c = 0; c < colsInRow(r); c++) grid[r]![c] = 'א';
    const phantom = snapToGrid(BOARD_W - 1, 54 + 26, BOARD_W, grid);
    expect(phantom === null || phantom.col < colsInRow(phantom.row)).toBe(true);
  });
  it('mkGrid leaves the phantom cell empty', () => {
    const g = mkGrid();
    expect(g[1]![COLS - 1]).toBeNull();
  });
});

describe('syllable drums data', () => {
  it('every beat is a syllable with nikud, 2-3 per word', () => {
    for (const w of DRUM_WORDS) {
      expect(w.syllables.length).toBeGreaterThanOrEqual(2);
      expect(w.syllables.length).toBeLessThanOrEqual(3);
      for (const syl of w.syllables) expect(syl).toMatch(/[\u05B0-\u05C7]/);
      expect(w.syllables.join('').replace(/[\u05B0-\u05C7]/g, '')).toBe(w.word.replace(/[\u05B0-\u05C7]/g, ''));
    }
  });
});

describe('answer cannon questions', () => {
  it('has no duplicate questions, no x/÷ and correct is not among wrong', () => {
    const seen = new Set<string>();
    for (const q of CANNON_QUESTIONS) {
      expect(seen.has(q.question)).toBe(false);
      seen.add(q.question);
      expect(q.question).not.toMatch(/[×÷]/);
      expect(q.wrong).not.toContain(q.correct);
      expect(new Set(q.wrong).size).toBe(3);
    }
  });
});

describe('letter slingshot', () => {
  it('no /k/ sound-alike (כ/ק) or ח/כ distractors', () => {
    const kLike = /^[\u05DB\u05E7]/;
    for (const lvl of LEVELS) {
      if (lvl.letter === 'ק' || lvl.letter === 'כ') {
        for (const w of lvl.wrong) expect(w.replace(/[\u05B0-\u05C7]/g, '')).not.toMatch(kLike);
        for (const w of lvl.wrong) expect(w.replace(/[\u05B0-\u05C7]/g, '')).not.toMatch(/^ח/);
      }
      if (lvl.letter === 'ח') {
        for (const w of lvl.wrong) expect(w.replace(/[\u05B0-\u05C7]/g, '')).not.toMatch(kLike);
      }
    }
  });
  it('boxes fit inside narrow canvases', () => {
    for (const W of [320, 360, 390, 800]) {
      const { w, x } = boxLayout(W);
      expect(w).toBeLessThanOrEqual(BOX_W);
      expect(x + w).toBeLessThanOrEqual(W);
    }
  });
});

describe('simon store', () => {
  it('abandonGame resets the run but keeps best', () => {
    const { initGame, abandonGame } = useSimonStore.getState();
    useSimonStore.setState({ best: 7 });
    initGame();
    useSimonStore.setState({ phase: 'input', roundScore: 3 });
    abandonGame();
    const s = useSimonStore.getState();
    expect(s.phase).toBe('menu');
    expect(s.sequence).toEqual([]);
    expect(s.best).toBe(7);
  });
});
