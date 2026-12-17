import { describe, it, expect } from 'vitest';
import { CHARACTERS, SETTINGS, STORY_TEMPLATES, resolveText } from '@/app/games/puppet-story/data/storyTemplates';

const byId = (id: string) => CHARACTERS.find((c) => c.id === id)!;
const setting = SETTINGS[0]!;

function allText(c1Id: string, c2Id: string) {
  const c1 = byId(c1Id), c2 = byId(c2Id);
  return STORY_TEMPLATES.flatMap((t) => [
    ...t.panels,
    ...t.questions.flatMap((q) => [q.question, ...q.options]),
  ]).map((raw) => resolveText(raw, c1, c2, setting));
}

describe('puppet-story gender agreement', () => {
  it('marks only the princess and the fairy as female', () => {
    expect(CHARACTERS.filter((c) => c.female).map((c) => c.id)).toEqual(['princess', 'fairy']);
  });

  it.each([
    ['rabbit', 'fox'], ['princess', 'fairy'], ['princess', 'bear'], ['lion', 'fairy'],
  ])('leaves no unresolved token for %s + %s', (a, b) => {
    for (const line of allText(a, b)) expect(line).not.toMatch(/[{}|]/);
  });

  it('uses the feminine form for a female first character', () => {
    const line = resolveText(STORY_TEMPLATES[0]!.panels[0]!, byId('princess'), byId('fox'), setting);
    expect(line).toBe('פעם הייתה נסיכה 👸 שגרה ביער הקסום 🌲.');
  });

  it('agrees the second character on its own gender', () => {
    const line = resolveText(STORY_TEMPLATES[0]!.panels[4]!, byId('bear'), byId('fairy'), setting);
    expect(line).toBe('דוב אמר: "אל תדאגי! אני אעזור לך!"');
  });

  it('uses the feminine plural only when both characters are female', () => {
    const last = STORY_TEMPLATES[0]!.panels[7]!;
    expect(resolveText(last, byId('princess'), byId('fairy'), setting)).toContain('הן נשארו ידידות טובות');
    expect(resolveText(last, byId('princess'), byId('lion'), setting)).toContain('הם נשארו ידידים טובים');
  });
});
