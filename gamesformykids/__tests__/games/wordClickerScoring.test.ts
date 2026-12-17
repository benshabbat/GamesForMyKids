import { beforeEach, describe, expect, it } from 'vitest';
import { useWordClickerStore } from '@/app/games/word-clicker/wordClickerStore';

const store = useWordClickerStore;

function setWord(word: string) {
  store.setState({
    words: [word, 'דג'], wordIndex: 0, currentLetterIndex: 0, wordComplete: false, wordHadMistake: false,
    floatingLetters: [...word].map((letter, i) => ({
      id: `w-${i}-${letter}`, letter, x: 0, y: 0, isCorrectNext: i === 0, shaking: false,
    })).concat({ id: 'd-0-ק', letter: 'ק', x: 0, y: 0, isCorrectNext: false, shaking: false }),
  });
}

function tapLetters(letters: string) {
  [...letters].forEach((letter, i) => store.getState().tapLetter(`w-${i}-${letter}`));
}

beforeEach(() => {
  store.getState().reset();
  store.getState().startGame();
});

describe('word-clicker scoring', () => {
  it('scores a word built without mistakes', () => {
    setWord('כלב');
    tapLetters('כלב');
    expect(store.getState().score).toBe(1);
  });

  it('does not score a word that needed a wrong tap, so the result is not always perfect', () => {
    setWord('כלב');
    store.getState().tapLetter('d-0-ק');
    tapLetters('כלב');
    expect(store.getState().wordComplete).toBe(true);
    expect(store.getState().score).toBe(0);

    store.getState().nextWord();
    expect(store.getState().wordHadMistake).toBe(false);
  });

  it('never offers the regular form of a final letter in the word as a distractor', () => {
    for (let i = 0; i < 40; i++) {
      store.setState({ words: ['ספר', 'שלום'], wordIndex: 0 });
      store.getState().nextWord();
      const letters = store.getState().floatingLetters.map((l) => l.letter);
      expect(letters).toContain('ם');
      expect(letters).not.toContain('מ');
    }
  });
});
