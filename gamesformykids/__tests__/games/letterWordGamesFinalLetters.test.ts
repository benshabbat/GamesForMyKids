import { describe, expect, it } from 'vitest';
import { WORD_PUZZLES } from '@/app/games/word-builder/data/words';
import { WORD_SETS } from '@/app/games/word-search/data/wordSets';
import { TYPING_WORDS_BY_LEVEL } from '@/app/games/typing-race/typingWordBank';
import { WORD_PRONUNCIATIONS as CLICKER_WORDS } from '@/app/games/word-clicker/wordClickerStore';
import { CROSSWORD_PUZZLES } from '@/app/games/crossword/data/puzzles';
import { DRAG_LEVELS } from '@/app/games/drag-sort/dragSortData';
import { RACER_QUESTIONS } from '@/app/games/hebrew-racer/hebrewRacerData';

const FINALS = new Set(['ך', 'ם', 'ן', 'ף', 'ץ']);
const HAS_FINAL_FORM = new Set(['כ', 'מ', 'נ', 'פ', 'צ']);
const stripNikud = (s: string) => s.replace(/[\u0591-\u05C7]/g, '');

/** Every space- or hyphen-separated Hebrew word, niqqud removed. */
function words(text: string): string[] {
  return stripNikud(text).split(/[\s\-–—]+/).map((w) => w.replace(/[^\u05D0-\u05EA]/g, '')).filter(Boolean);
}

const SOURCES: Record<string, string[]> = {
  'word-builder': WORD_PUZZLES.map((p) => p.word),
  'word-search': WORD_SETS.flatMap((s) => s.words),
  'typing-race': Object.values(TYPING_WORDS_BY_LEVEL).flat(),
  'word-clicker': Object.keys(CLICKER_WORDS),
  crossword: CROSSWORD_PUZZLES.flatMap((p) => p.clues.map((c) => c.answer)),
  'drag-sort': DRAG_LEVELS.flatMap((l) => [...l.items.map((i) => i.label), ...l.categories.map((c) => c.label)]),
  'hebrew-racer': RACER_QUESTIONS.flatMap((q) => [q.answer, ...q.wrongOptions]),
};

describe.each(Object.entries(SOURCES))('%s words', (_game, list) => {
  it('use final letters only at the end of a word, and the final form there', () => {
    const bad: string[] = [];
    for (const word of list.flatMap(words)) {
      const letters = [...word];
      if (letters.slice(0, -1).some((ch) => FINALS.has(ch))) bad.push(`${word} (final mid-word)`);
      if (letters.length > 1 && HAS_FINAL_FORM.has(letters[letters.length - 1]!)) bad.push(`${word} (regular form at end)`);
    }
    expect(bad).toEqual([]);
  });
});
