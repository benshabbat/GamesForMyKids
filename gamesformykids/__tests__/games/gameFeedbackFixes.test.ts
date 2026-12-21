// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useWordChainGame } from '@/lib/quiz/useWordChainGame';
import { wordChainResultText, wordsCountLabel } from '@/app/games/word-chain/WordChainGame';
import { maskFirstLetter } from '@/app/games/letter-race/components/LetterRacePlayScreen';
import { usePuppetStore } from '@/app/games/puppet-story/puppetStore';
import { CHARACTERS, SETTINGS, STORY_TEMPLATES } from '@/app/games/puppet-story/data/storyTemplates';
import { useSnakesLaddersStore } from '@/app/games/snakes-ladders/snakesLaddersStore';

describe('word-chain mistake feedback', () => {
  it('records the picked word and the valid word(s) when the answer is wrong', () => {
    const { result } = renderHook(() => useWordChainGame());
    act(() => result.current.startGame());
    const { choices, lastLetter } = result.current;
    const wrong = choices.find((c) => c[0] !== lastLetter)!;
    act(() => result.current.selectAnswer(wrong));
    expect(result.current.phase).toBe('result');
    expect(result.current.mistake?.picked).toBe(wrong);
    expect(result.current.mistake?.correct).toEqual(choices.filter((c) => c[0] === lastLetter));
    act(() => result.current.restart());
    expect(result.current.mistake).toBeNull();
  });

  it('chooses the result text by score, with singular and plural', () => {
    expect(wordChainResultText(0).title).toBe('אפשר לנסות שוב!');
    expect(wordChainResultText(1).subtitle).toContain('מילה אחת');
    expect(wordsCountLabel(2)).toBe('2 מילים');
    expect(wordChainResultText(10).title).toContain('שרשרת שלמה');
  });
});

describe('letter-race', () => {
  it('hides the first letter of the word', () => {
    expect(maskFirstLetter('כלב')).toBe('_לב');
    expect(maskFirstLetter('כֶּלֶב')).toBe('_לֶב');
  });
});

describe('puppet-story per-question feedback', () => {
  beforeEach(() => usePuppetStore.getState().restart());

  it('remembers whether the last answer was right, and the right option', () => {
    const template = STORY_TEMPLATES[0]!;
    usePuppetStore.setState({
      phase: 'quiz', char1: CHARACTERS[0]!, char2: CHARACTERS[1]!, setting: SETTINGS[0]!, template, questionIndex: 0,
    });
    const q = template.questions[0]!;
    const wrong = q.options.findIndex((_, i) => i !== q.correctIndex);
    usePuppetStore.getState().answerQuestion(wrong);
    expect(usePuppetStore.getState().lastAnswer).toEqual({ correct: false, rightOption: q.options[q.correctIndex] });
    usePuppetStore.getState().answerQuestion(template.questions[1]!.correctIndex);
    expect(usePuppetStore.getState().lastAnswer?.correct).toBe(true);
  });
});

describe('snakes-ladders wrong answer', () => {
  it('names the right answer in the message', () => {
    const store = useSnakesLaddersStore;
    const question = { id: 1, question: 'q', answer: 'התשובה', wrongOptions: ['x', 'y', 'z'], emoji: '❓' };
    store.setState({
      phase: 'quiz', pendingQuestion: question as never, pendingSquare: 4, pendingSpecialType: 'ladder', currentPlayer: 0,
    });
    store.getState().answerQuestion('x');
    expect(store.getState().lastMessage).toContain('התשובה');
  });
});
