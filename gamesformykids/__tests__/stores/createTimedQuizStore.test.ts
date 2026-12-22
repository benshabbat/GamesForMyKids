import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTimedQuizStore } from '@/lib/stores/createTimedQuizStore';

const store = () =>
  createTimedQuizStore({
    initialLevel: 1,
    questionsPerGame: 3,
    timePerQuestion: 5,
    generateQuestion: () => ({ answer: 1 }),
    calcScore: (score) => score + 1,
  }).useStore;

describe('createTimedQuizStore tick', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('stops the clock while the page is hidden', () => {
    const s = store();
    s.getState().startGame(1);
    const before = s.getState().timeLeft;
    vi.stubGlobal('document', { hidden: true });
    s.getState().tick();
    expect(s.getState().timeLeft).toBe(before);
    vi.stubGlobal('document', { hidden: false });
    s.getState().tick();
    expect(s.getState().timeLeft).toBe(before - 1);
  });
});
