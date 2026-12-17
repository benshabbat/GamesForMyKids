import { describe, it, expect } from 'vitest';
import { BODY_QUESTIONS } from '@/lib/quiz/data/body';
import { buildBodyChoices } from '@/lib/quiz/useHumanBodyGame';

describe('buildBodyChoices', () => {
  it.each(BODY_QUESTIONS.map((q) => [q.part, q] as const))('"%s": four different job sentences, one correct', (_part, question) => {
    const choices = buildBodyChoices(question, BODY_QUESTIONS);
    const jobs = new Set(BODY_QUESTIONS.map((q) => q.function));
    expect(choices).toHaveLength(4);
    expect(new Set(choices).size).toBe(4);
    expect(choices).toContain(question.function);
    // Every choice is an organ's job, never a bare organ name.
    for (const choice of choices) expect(jobs.has(choice)).toBe(true);
  });

  it('uses the jobs of the organs named in wrongOptions', () => {
    const heart = BODY_QUESTIONS.find((q) => q.part === 'לב')!;
    const lungs = BODY_QUESTIONS.find((q) => q.part === 'ריאות')!;
    expect(buildBodyChoices(heart, BODY_QUESTIONS)).toContain(lungs.function);
  });
});
