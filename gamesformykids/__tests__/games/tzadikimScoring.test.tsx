// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, renderHook, screen } from '@testing-library/react';

const save = vi.fn();
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResult: save, saveGameResultRef: { current: save } }),
}));

import { useTzadikimGame } from '@/app/games/tzadikim/useTzadikimGame';
import ResultView from '@/app/games/tzadikim/components/ResultView';
import { TZADIKIM_STORIES } from '@/app/games/tzadikim/data/tzadikim';

type Game = ReturnType<typeof useTzadikimGame>;

/** Answers every question of the current quiz, right or wrong. */
function answerQuiz(result: { current: Game }, right: boolean) {
  const count = result.current.totalQuestions;
  for (let i = 0; i < count; i++) {
    const q = result.current.currentQuestion!;
    act(() => result.current.selectAnswer(right ? q.correctIndex : (q.correctIndex + 1) % q.answers.length));
    act(() => result.current.nextQuestion());
  }
}

beforeEach(() => save.mockClear());
afterEach(cleanup);

describe('tzadikim scoring', () => {
  it("rates each story by that story's answers, not by the running total", () => {
    const { result } = renderHook(() => useTzadikimGame());
    act(() => result.current.startStory(0));
    act(() => result.current.startQuiz());
    answerQuiz(result, true);
    expect(result.current.phase).toBe('result');
    expect(result.current.storyScore).toBe(3);

    act(() => result.current.nextStory());
    act(() => result.current.startQuiz());
    answerQuiz(result, false);
    // The old stars were `score % 3` of the total: 3 right + 0 right showed 3 stars here.
    expect(result.current.storyScore).toBe(0);
    expect(result.current.score).toBe(3);
  });

  it('retaking a story replaces its score, so the total never passes the maximum', () => {
    const { result } = renderHook(() => useTzadikimGame());
    act(() => result.current.startStory(0));
    act(() => result.current.startQuiz());
    answerQuiz(result, true);
    act(() => result.current.nextStory());
    act(() => result.current.backToMenu());

    act(() => result.current.startStory(0));
    act(() => result.current.startQuiz());
    answerQuiz(result, true);
    expect(result.current.score).toBe(3);
  });

  it('saves the final total shown on the summary, once', () => {
    const { result } = renderHook(() => useTzadikimGame());
    act(() => result.current.startStory(0));
    for (let i = 0; i < TZADIKIM_STORIES.length; i++) {
      act(() => result.current.startQuiz());
      answerQuiz(result, i % 2 === 0);
      act(() => result.current.nextStory());
    }
    expect(result.current.phase).toBe('complete');
    expect(save).toHaveBeenCalledTimes(1);
    expect(save.mock.calls[0]![0]).toMatchObject({ score: result.current.score });
    expect(result.current.score).toBe(Math.ceil(TZADIKIM_STORIES.length / 2) * 3);
  });

  it('lights one star per right answer in the story', () => {
    const story = TZADIKIM_STORIES[2]!;
    render(
      <ResultView story={story} storyIndex={2} totalStories={TZADIKIM_STORIES.length}
        score={7} storyScore={1} maxScore={18} onNextStory={() => {}} />,
    );
    const stars = screen.getAllByText('⭐');
    expect(stars.filter((s) => s.className.includes('opacity-100'))).toHaveLength(1);
  });
});
