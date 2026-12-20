import { describe, it, expect, vi } from 'vitest';
import { INGREDIENTS, RECIPES } from '@/app/games/cooking-game/cookingData';
import { amountPhrase, countWord, ingredientLabel } from '@/app/games/cooking-game/cookingPhrases';

vi.mock('@/lib/utils/speech/speaker', () => ({ speakHebrew: vi.fn(async () => true), cancelSpeech: vi.fn() }));

describe('cooking-game: Hebrew amounts agree with the noun', () => {
  it('uses feminine numbers for feminine nouns and masculine for masculine', () => {
    expect(amountPhrase('egg', 3)).toBe('שלוש ביצים');
    expect(amountPhrase('tomato', 2)).toBe('שתי עגבניות');
    expect(amountPhrase('cucumber', 2)).toBe('שני מלפפונים');
    expect(amountPhrase('dough', 1)).toBe('כדור בצק אחד');
    expect(amountPhrase('oil', 1)).toBe('כף שמן אחת');
    expect(amountPhrase('cheese', 3)).toBe('שלוש פרוסות גבינה');
  });

  it('says the remaining count in the right gender', () => {
    expect(countWord(2, true)).toBe('שתיים');
    expect(countWord(2, false)).toBe('שניים');
    expect(countWord(1, true)).toBe('אחת');
  });

  it('every recipe step uses a known ingredient and a count that has words', () => {
    for (const recipe of RECIPES) {
      for (const step of recipe.steps) {
        expect(INGREDIENTS[step.ingredient], `${recipe.name}: ${step.ingredient}`).toBeDefined();
        expect(step.count).toBeGreaterThanOrEqual(1);
        expect(step.count).toBeLessThanOrEqual(5);
        expect(amountPhrase(step.ingredient, step.count)).not.toMatch(/\d/);
        expect(ingredientLabel(step.ingredient, step.count)).not.toBe(step.ingredient);
      }
    }
  });
});
