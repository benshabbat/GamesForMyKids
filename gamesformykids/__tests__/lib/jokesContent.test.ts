import { describe, it, expect } from 'vitest';
import { JOKES } from '@/lib/constants/jokes';

const stripNikud = (s: string) => s.replace(/[\u0591-\u05C7]/g, '');

describe('jokes content', () => {
  it('has unique ids', () => {
    expect(new Set(JOKES.map((j) => j.id)).size).toBe(JOKES.length);
  });

  it('has jokes in every category', () => {
    for (const cat of ['animals', 'school', 'food'] as const) {
      expect(JOKES.filter((j) => j.category === cat).length).toBeGreaterThan(5);
    }
  });

  it('never mentions alcohol or being drunk', () => {
    const banned = /שמפני|יין|בירה|וודקה|שיכור|מרוסק|🍷|🍺|🍾|🥂/;
    for (const j of JOKES) expect(stripNikud(`${j.setup} ${j.punchline}`)).not.toMatch(banned);
  });
});
