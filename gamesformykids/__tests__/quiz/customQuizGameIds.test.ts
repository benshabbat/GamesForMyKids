import { describe, it, expect } from 'vitest';
import { CUSTOM_QUIZ_GAME_IDS } from '@/lib/quiz/registry/customQuizGameIds';
import { CUSTOM_QUIZ_GAMES } from '@/lib/quiz/registry/customQuizGames';
import { getQuizGameComponent } from '@/lib/quiz/quizGameRegistry';

describe('custom quiz game ids', () => {
  it('lists exactly the games the custom quiz registry renders', () => {
    expect([...CUSTOM_QUIZ_GAME_IDS].sort()).toEqual(Object.keys(CUSTOM_QUIZ_GAMES).sort());
  });

  it('routes every one of them to a quiz component', () => {
    for (const id of CUSTOM_QUIZ_GAME_IDS) expect(getQuizGameComponent(id)).not.toBeNull();
    expect(getQuizGameComponent('animals')).toBeNull();
  });
});
