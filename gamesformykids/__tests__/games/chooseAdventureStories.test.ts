import { describe, it, expect } from 'vitest';
import { STORIES } from '@/lib/constants/stories/stories';
import { countEndings } from '@/app/games/choose-adventure/components/StoryMenu';

describe('choose-adventure: story graphs', () => {
  it.each(STORIES.map((s) => [s.id, s] as const))('%s: every choice leads somewhere and every page is reachable', (_id, story) => {
    const ids = new Set(story.nodes.map((n) => n.id));
    expect(ids.has(story.startId)).toBe(true);
    const seen = new Set<string>([story.startId]);
    const queue = [story.startId];
    while (queue.length) {
      const id = queue.shift();
      const node = story.nodes.find((n) => n.id === id)!;
      if (!node.isEnding) expect(node.choices?.length ?? 0, `${node.id} is a dead end`).toBeGreaterThan(0);
      for (const c of node.choices ?? []) {
        expect(ids.has(c.nextId), `${node.id} → ${c.nextId}`).toBe(true);
        if (!seen.has(c.nextId)) { seen.add(c.nextId); queue.push(c.nextId); }
      }
    }
    expect([...ids].filter((id) => !seen.has(id))).toEqual([]);
  });

  it('the endings counter matches the endings in the story (was hard-coded to 4)', () => {
    for (const story of STORIES) {
      expect(countEndings(story)).toBe(story.nodes.filter((n) => n.isEnding).length);
      expect(countEndings(story)).toBeGreaterThan(0);
    }
  });
});
