import { beforeEach, describe, expect, it } from 'vitest';
import { useHebrewRacerStore } from '@/app/games/hebrew-racer/hebrewRacerStore';
import { TOTAL_CHECKPOINTS } from '@/app/games/hebrew-racer/hebrewRacerData';

const store = useHebrewRacerStore;

function askQuestion() {
  store.getState().triggerQuestion();
  return store.getState().currentQuestion!;
}

function wrongChoice() {
  const q = store.getState().currentQuestion!;
  return q.wrongOptions[0];
}

describe('hebrew-racer race-ending answer', () => {
  beforeEach(() => {
    store.getState().reset();
    store.getState().startGame();
  });

  it('shows the jump feedback for the winning answer before the result screen', () => {
    store.setState({ checkpoint: TOTAL_CHECKPOINTS - 1 });
    const q = askQuestion();

    store.getState().answerQuestion(q.answer);

    expect(store.getState().phase).toBe('jumping');
    expect(store.getState().feedback).toBe('correct');
    expect(store.getState().won).toBe(true);
    expect(store.getState().checkpoint).toBe(TOTAL_CHECKPOINTS);

    store.getState().resumeRacing();
    expect(store.getState().phase).toBe('result');
  });

  it('shows the crash feedback (with the right answer) for the last life before the result screen', () => {
    store.setState({ lives: 1 });
    askQuestion();

    store.getState().answerQuestion(wrongChoice());

    expect(store.getState().phase).toBe('crashing');
    expect(store.getState().feedback).toBe('wrong');
    expect(store.getState().lives).toBe(0);
    expect(store.getState().won).toBe(false);
    // The screen reads the right answer from currentQuestion during the crash.
    expect(store.getState().currentQuestion).not.toBeNull();

    store.getState().resumeRacing();
    expect(store.getState().phase).toBe('result');
  });

  it('a mid-race answer still goes back to racing', () => {
    const q = askQuestion();
    store.getState().answerQuestion(q.answer);
    expect(store.getState().phase).toBe('jumping');
    store.getState().resumeRacing();
    expect(store.getState().phase).toBe('racing');
  });
});
