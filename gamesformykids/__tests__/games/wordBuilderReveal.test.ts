import { beforeEach, describe, expect, it } from 'vitest';
import { useWordBuilderStore } from '@/app/games/word-builder/wordBuilderStore';
import { WORD_PUZZLES } from '@/app/games/word-builder/data/words';

const store = useWordBuilderStore;
const [first, second] = [WORD_PUZZLES[0]!, WORD_PUZZLES[1]!];

/** Taps the tiles so that they spell `word`. */
function spell(word: string) {
  for (const letter of word) {
    const idx = store.getState().available.findIndex((l) => !l.used && l.letter === letter);
    store.getState().pressLetter(idx);
  }
}

beforeEach(() => {
  store.getState().startGame();
  const lettersOf = (w: string) => [...w].map((letter) => ({ letter, used: false }));
  store.setState({ puzzles: [first, second], index: 0, score: 0, available: lettersOf(first.word) });
});

describe('word-builder scoring', () => {
  it('a word solved after a wrong try (which shows the word) earns no point', () => {
    spell([...first.word].reverse().join(''));
    expect(store.getState().status).toBe('wrong');

    store.getState().clearTyped();
    spell(first.word);
    expect(store.getState().status).toBe('correct');
    expect(store.getState().score).toBe(0);
  });

  it('a word solved on the first try earns the point, and the next word starts fresh', () => {
    spell([...first.word].reverse().join(''));
    store.getState().clearTyped();
    spell(first.word);
    store.getState().next();

    spell(second.word);
    expect(store.getState().status).toBe('correct');
    expect(store.getState().score).toBe(1);
  });
});
