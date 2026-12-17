import { beforeEach, describe, expect, it } from 'vitest';
import { AI_CORRECT_CHANCE, pickAiAnswer } from '@/app/games/snakes-ladders/useSnakesLadders';
import { useSnakesLaddersStore } from '@/app/games/snakes-ladders/snakesLaddersStore';
import type { SNLQuestion } from '@/app/games/snakes-ladders/data/questions';

const question: SNLQuestion = {
  id: 1, emoji: '➕', difficulty: 'easy', question: 'כמה זה 3 + 4?', answer: '7', wrongOptions: ['5', '8', '6'],
};

describe('pickAiAnswer', () => {
  it('answers correctly below the chance and wrongly at or above it', () => {
    expect(pickAiAnswer(question, () => AI_CORRECT_CHANCE - 0.01)).toBe('7');
    const wrong = pickAiAnswer(question, () => AI_CORRECT_CHANCE);
    expect(question.wrongOptions).toContain(wrong);
  });

  it('is not always right: a spread of rolls produces both outcomes at about the set rate', () => {
    const rolls = Array.from({ length: 100 }, (_, i) => i / 100);
    const correct = rolls.filter(r => pickAiAnswer(question, () => r) === '7').length;
    expect(correct).toBe(Math.round(AI_CORRECT_CHANCE * 100));
  });
});

describe('snakes & ladders rollDice guard', () => {
  beforeEach(() => {
    useSnakesLaddersStore.getState().resetGame();
  });

  it('ignores a roll outside the rolling phase', () => {
    useSnakesLaddersStore.getState().rollDice();
    expect(useSnakesLaddersStore.getState().diceValue).toBe(0);
  });

  it('ignores a tap on the roll button while it is the computer\'s turn', () => {
    useSnakesLaddersStore.getState().startGame('solo');
    useSnakesLaddersStore.setState({ currentPlayer: 1 });
    useSnakesLaddersStore.getState().rollDice();
    expect(useSnakesLaddersStore.getState().diceValue).toBe(0);

    useSnakesLaddersStore.getState().rollDice('computer');
    expect(useSnakesLaddersStore.getState().diceValue).toBeGreaterThan(0);
  });

  it('does not let the computer\'s timer roll for the child', () => {
    useSnakesLaddersStore.getState().startGame('solo');
    useSnakesLaddersStore.getState().rollDice('computer');
    expect(useSnakesLaddersStore.getState().diceValue).toBe(0);
  });

  it('lets the player roll on their own turn and overshooting 100 still wins', () => {
    useSnakesLaddersStore.getState().startGame('two-player');
    useSnakesLaddersStore.setState({
      players: [
        { name: 'א', emoji: '🔵', position: 99, isAI: false },
        { name: 'ב', emoji: '🔴', position: 0, isAI: false },
      ],
    });
    useSnakesLaddersStore.getState().rollDice();
    const s = useSnakesLaddersStore.getState();
    expect(s.phase).toBe('result');
    expect(s.winner).toBe(0);
    expect(s.players[0].position).toBe(100);
  });
});
