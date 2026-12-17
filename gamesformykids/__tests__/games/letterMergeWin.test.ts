import { afterEach, describe, expect, it, vi } from 'vitest';
import { useLetterMergeStore, ALEF_BET, WIN_LETTER } from '@/app/games/letter-merge/letterMergeStore';

const store = useLetterMergeStore;

afterEach(() => {
  vi.restoreAllMocks();
  store.getState().reset();
});

/** Deals the starting letters א ב ג ד in turn. */
function dealInTurn() {
  let i = 0;
  vi.spyOn(Math, 'random').mockImplementation(() => (i++ % 4) / 4 + 0.01);
}

describe('letter-merge', () => {
  it('can actually be won: one column per starting letter reaches the target letter', () => {
    dealInTurn();
    store.getState().startGame();

    let drops = 0;
    while (store.getState().phase === 'playing' && drops < 500) {
      store.getState().dropLetter(ALEF_BET.indexOf(store.getState().nextLetterVal));
      drops += 1;
    }

    expect(store.getState().phase).toBe('result');
    expect(store.getState().won).toBe(true);
    expect(store.getState().maxLetterReached).toBe(WIN_LETTER);
    expect(drops).toBeLessThan(100);
  });

  it('ends the game (not a win) when a column fills up without merging', () => {
    dealInTurn();
    store.getState().startGame();
    for (let i = 0; i < 7 && store.getState().phase === 'playing'; i++) store.getState().dropLetter(0);
    expect(store.getState().phase).toBe('result');
    expect(store.getState().won).toBe(false);
  });

  it('ignores drops once the game is over', () => {
    store.getState().startGame();
    store.setState({ phase: 'result' });
    store.getState().dropLetter(0);
    expect(store.getState().columns[0]).toEqual([]);
  });
});
