import { describe, expect, it } from 'vitest';
import { SCENES } from '@/app/games/spot-the-difference/data';

// Hebrew name of every item that carries a difference (the hint must name this item).
const ITEM_NAMES: Record<string, string> = {
  '🐭': 'עכבר', '🐼': 'פנדה', '🐮': 'פרה', '🐧': 'פינגווין', '🐤': 'אפרוח',
  '🍕': 'פיצה', '🍱': 'קופסה', '🥞': 'לביבות', '🥩': 'בשר', '🌽': 'תירס',
  '🌲': 'עץ', '🌿': 'צמח', '💐': 'זר', '🚕': 'מונית', '🐈': 'חתול',
  '🐠': 'דג', '🐙': 'תמנון', '🐚': 'צדפה', '🐳': 'לוויתן', '🐢': 'צב',
  '☀️': 'שמש', '☁️': 'ענן', '🌨️': 'שלג', '⭐': 'כוכב', '🌟': 'כוכב זוהר',
};

describe('spot-the-difference scenes', () => {
  for (const scene of SCENES) {
    describe(scene.name, () => {
      it('has every difference inside the grid, once', () => {
        const indexes = scene.diffs.map(d => d.index);
        expect(new Set(indexes).size).toBe(indexes.length);
        for (const i of indexes) {
          expect(i).toBeGreaterThanOrEqual(0);
          expect(i).toBeLessThan(scene.items.length);
        }
      });

      it('names the changed item in every hint', () => {
        for (const d of scene.diffs) {
          const item = scene.items[d.index]!;
          const name = ITEM_NAMES[item];
          expect(name, `no name for ${item} (${scene.name} #${d.index})`).toBeDefined();
          expect(d.hint, `${scene.name} #${d.index} is ${item}`).toContain(name);
        }
      });

      it('swaps in an emoji that is neither the original nor already in the scene', () => {
        for (const d of scene.diffs) {
          expect(d.altEmoji).not.toBe(scene.items[d.index]);
          expect(scene.items).not.toContain(d.altEmoji);
        }
      });
    });
  }
});
