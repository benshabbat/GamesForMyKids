import { describe, expect, it } from 'vitest';
import { NIKUD_QUESTIONS, nikudChoicesFor } from '@/app/games/nikud-drag/nikudDragData';

// "Pick the nikud you heard": צֵירֵי and סֶגּוֹל are both read "e", so with both on screen the child
// hearing "כֵּ" had two right answers and only one was accepted.
const SOUND: Record<string, string> = { kamatz: 'a', chirik: 'i', tsere: 'e', segol: 'e', holam: 'o' };

describe('nikud-drag choices', () => {
  for (const q of NIKUD_QUESTIONS) {
    it(`${q.syllable}: offers the answer and no other nikud that sounds the same`, () => {
      const choices = nikudChoicesFor(q);
      expect(choices.map(c => c.id)).toContain(q.targetNikudId);
      const sameSound = choices.filter(c => SOUND[c.id] === SOUND[q.targetNikudId]);
      expect(sameSound.map(c => c.id)).toEqual([q.targetNikudId]);
      expect(choices.length).toBeGreaterThanOrEqual(4);
    });
  }
});
