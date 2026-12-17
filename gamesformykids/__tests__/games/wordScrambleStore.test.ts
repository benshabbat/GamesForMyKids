import { beforeEach, describe, expect, it } from 'vitest';
import { useWordScrambleStore } from '@/app/games/word-scramble/wordScrambleStore';

const store = useWordScrambleStore;

/** Taps the scrambled letters in the order that spells the current word. */
function solveCurrentWord() {
  const { words, wIdx } = store.getState();
  for (const ch of [...words[wIdx]!.word]) {
    const slot = store.getState().letters.find((l) => !l.picked && l.ch === ch)!;
    store.getState().pickLetter(slot.idx);
  }
}

beforeEach(() => {
  store.getState().startGame();
});

describe('word-scramble store', () => {
  it('never deals the letters already in the right order', () => {
    for (let i = 0; i < 30; i++) {
      store.getState().startGame();
      const { words, letters } = store.getState();
      expect(letters.map((l) => l.ch).join('')).not.toBe(words[0]!.word);
    }
  });

  it('advances exactly one word even if the advance timer fires twice', () => {
    solveCurrentWord();
    expect(store.getState().correct).toBe(true);

    store.getState().advanceWord();
    store.getState().advanceWord();

    expect(store.getState().wIdx).toBe(1);
    expect(store.getState().score).toBe(20);
  });

  it('ignores taps on the answer slots while the solved word is celebrating', () => {
    solveCurrentWord();
    const before = store.getState().picked.length;
    store.getState().unpick(0);
    expect(store.getState().picked).toHaveLength(before);
  });

  it('ignores picks once the last life is lost, so mistakes cannot exceed the lives', () => {
    store.setState({ lives: 0 });
    const first = store.getState().letters[0]!;
    store.getState().pickLetter(first.idx);
    expect(store.getState().picked).toHaveLength(0);
    expect(store.getState().lives).toBe(0);
  });
});
