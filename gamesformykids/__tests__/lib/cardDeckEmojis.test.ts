import { describe, it, expect } from 'vitest';
import { GAME_ITEMS_MAP } from '@/lib/constants/gameItemsMap';
import { RETIRED_GAME_IDS } from '@/lib/registry/gameOverrides';

/**
 * Card games say a word and the child taps its card, which shows the emoji (and digit) but not the word.
 * Two cards that look the same make the right answer a coin toss.
 */

// Games whose cards draw a photo, flag or number instead of the emoji.
const NOT_EMOJI_CARDS = new Set([
  'dinosaurs', 'soccer-logos', 'car-brands', 'world-landmarks', 'solar-system', 'famous-paintings',
  'tech-logos', 'dog-breeds', 'cat-breeds', 'nba-teams', 'exotic-birds', 'butterflies',
  'flags', 'geography-flags', 'geography-capitals', 'geography-continents', 'counting', 'math',
]);
const retired = new Set<string>(RETIRED_GAME_IDS);

const decks = Object.entries(GAME_ITEMS_MAP).filter(([id]) => !NOT_EMOJI_CARDS.has(id) && !retired.has(id));

// Tailwind's colour names; anything else (e.g. "brown", "silver") yields no class and a see-through card.
const TAILWIND_COLOURS = new Set([
  'slate', 'gray', 'zinc', 'neutral', 'stone', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald',
  'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'white', 'black',
]);

describe('card deck emojis', () => {
  it.each(decks)('%s: no two cards look the same', (_id, items) => {
    const looks = items!.map((item) => `${item.emoji}${item.digit ?? ''}`);
    const repeated = looks.filter((look, i) => looks.indexOf(look) !== i);
    expect(repeated).toEqual([]);
  });

  it('every card colour is a Tailwind colour', () => {
    const bad = Object.entries(GAME_ITEMS_MAP).flatMap(([id, items]) =>
      items!.flatMap((item) =>
        [...(item.color ?? '').matchAll(/(?<![\w-])(?:bg|from|via|to)-([a-z]+)(?:-\d+)?(?![\w-])/g)]
          .map((m) => m[1]!)
          .filter((name) => !TAILWIND_COLOURS.has(name))
          .map((name) => `${id}/${item.name}: ${name}`),
      ),
    );
    expect(bad).toEqual([]);
  });
});
