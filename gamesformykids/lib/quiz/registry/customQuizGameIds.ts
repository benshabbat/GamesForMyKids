/**
 * The games CUSTOM_QUIZ_GAMES renders. Kept apart from the registry itself so the
 * game page can tell "this is a custom quiz" without downloading every quiz's hook
 * and data: card games never load it, and a quiz loads it on demand.
 * __tests__/quiz/customQuizGameIds.test.ts keeps this list in step with the registry.
 */
export const CUSTOM_QUIZ_GAME_IDS = [
  'trivia-categories', 'riddles-pro', 'clock', 'color-mix', 'sequences', 'human-body',
  'trivia', 'science', 'nature', 'israel', 'soccer', 'sorting', 'patterns', 'life-cycles',
  'nikud', 'division', 'city-builder', 'story-builder', 'word-wheel', 'sound-quiz',
  'nikud-drag', 'dress-up',
] as const;
