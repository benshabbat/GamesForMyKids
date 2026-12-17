import { describe, expect, it } from 'vitest';
import { SCENES } from '@/app/games/find-in-scene/components/sceneData';

/** Scenes are drawn 16:9, so vertical percentages are scaled to width units before measuring. */
const ASPECT = 9 / 16;
const MIN_DISTANCE = 12;

describe('find-in-scene object spacing', () => {
  for (const scene of SCENES) {
    it(`${scene.id}: no two objects overlap`, () => {
      const tooClose: string[] = [];
      for (let i = 0; i < scene.objects.length; i++) {
        for (let j = i + 1; j < scene.objects.length; j++) {
          const a = scene.objects[i]!;
          const b = scene.objects[j]!;
          const d = Math.hypot(a.x - b.x, (a.y - b.y) * ASPECT);
          if (d < MIN_DISTANCE) tooClose.push(`${a.id}/${b.id} (${d.toFixed(1)})`);
        }
      }
      expect(tooClose).toEqual([]);
    });

    it(`${scene.id}: objects stay inside the picture`, () => {
      for (const o of scene.objects) {
        expect(o.x).toBeGreaterThanOrEqual(5);
        expect(o.x).toBeLessThanOrEqual(95);
        expect(o.y).toBeGreaterThanOrEqual(5);
        expect(o.y).toBeLessThanOrEqual(90);
      }
    });

    it(`${scene.id}: every prompt has enough objects in its category`, () => {
      for (const p of scene.prompts) {
        expect(scene.objects.filter(o => o.category === p.category)).toHaveLength(p.count);
      }
    });
  }
});
