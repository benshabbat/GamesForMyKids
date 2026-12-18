import { describe, it, expect } from 'vitest';
import { TRIVIA_CAT_QUESTIONS } from '@/lib/quiz/data/trivia-categories';
import { STORY_TEMPLATES, STORY_SEGMENTS_NIKUD, buildSpokenStory } from '@/lib/quiz/data/storyBuilderData';

const NIKUD = /[\u0591-\u05C7]/g;
// Matres lectionis, spaces and punctuation may differ between plain and voweled spelling.
const skeleton = (s: string) => s.replace(NIKUD, '').replace(/[ויא\s"'״׳?!.,\-—]/g, '');

describe('spoken nikud for quiz data', () => {
  it('trivia questionNikud reads the same words the question shows', () => {
    const bad = TRIVIA_CAT_QUESTIONS
      .filter((q) => q.questionNikud && /[A-Za-z0-9]/.test(q.question) === false)
      .filter((q) => skeleton(q.questionNikud!) !== skeleton(q.question))
      .map((q) => `${q.id}: ${q.question} ≠ ${q.questionNikud}`);
    expect(bad).toEqual([]);
  });

  it('story segments keep the same shape as the plain segments', () => {
    for (const s of STORY_TEMPLATES) {
      const nikud = STORY_SEGMENTS_NIKUD[s.id];
      expect(nikud, `story ${s.id}`).toBeDefined();
      expect(nikud!.length).toBe(s.segments.length);
      nikud!.forEach((seg, i) => expect(skeleton(seg)).toBe(skeleton(s.segments[i]!)));
    }
  });

  it('buildSpokenStory voweles the chosen words', () => {
    const story = STORY_TEMPLATES[0]!;
    const spoken = buildSpokenStory(story, ['רץ', 'ספה', 'גדולה', 'ישן']);
    expect(spoken).toContain('רָץ');
    expect(spoken).toContain('סַפָּה');
  });
});
