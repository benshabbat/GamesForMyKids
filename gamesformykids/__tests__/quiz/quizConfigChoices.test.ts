import { describe, expect, it } from 'vitest';
import { QUIZ_GAME_CONFIGS } from '@/lib/quiz/quizGameConfigs';
import { stripNikud } from '@/lib/utils/hebrewText';

const HAS_NIKUD = /[\u0591-\u05C7]/;

/**
 * Every question of every config-driven quiz, as a child sees it: the buttons must hold
 * exactly one right answer, no two buttons may read the same, and the right one must not
 * stand out by being the only word with nikud (riddles once did, in all 20 questions).
 */
describe.each(Object.entries(QUIZ_GAME_CONFIGS))('%s choices', (game, config) => {
  it('offers exactly one correct, distinct choice that does not stand out', () => {
    expect(config).toBeTruthy();
    config!.questions.forEach((q, i) => {
      const where = `${game} question ${i}`;
      const choices = config!.getChoices(q);
      expect(choices.length, where).toBeGreaterThanOrEqual(2);
      expect(choices.filter(c => config!.isCorrect(c, q)), where).toHaveLength(1);
      expect(new Set(choices.map(c => stripNikud(c).trim())).size, where).toBe(choices.length);
      const pointed = choices.filter(c => HAS_NIKUD.test(c)).length;
      expect(pointed === 0 || pointed === choices.length, `${where}: ${choices.join(' / ')}`).toBe(true);
    });
  });
});
