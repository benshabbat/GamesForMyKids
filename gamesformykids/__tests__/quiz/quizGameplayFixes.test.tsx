// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';

const { speakMock, cancelMock } = vi.hoisted(() => ({
  speakMock: vi.fn(async () => true),
  cancelMock: vi.fn(),
}));
vi.mock('@/lib/utils/speech/speaker', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  speakHebrew: speakMock,
  speak: speakMock,
  cancelSpeech: cancelMock,
}));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResult: vi.fn(), saveGameResultRef: { current: vi.fn() } }),
}));
// The result card's links and rating prompt read the router.
vi.mock('next/navigation', () => ({ useRouter: () => ({ back: vi.fn(), push: vi.fn() }), useParams: () => ({}) }));

import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { useQuizSession, avoidRepeatOpening } from '@/lib/quiz/useQuizSession';
import { useGenericQuizGame } from '@/lib/quiz/useGenericQuizGame';
import { useTriviaCategoriesGame } from '@/lib/quiz/useTriviaCategoriesGame';
import { useLifeCyclesGame } from '@/lib/quiz/useLifeCyclesGame';
import { QUIZ_GAME_CONFIGS, type QuizGameConfig } from '@/lib/quiz/quizGameConfigs';
import { KNOWLEDGE_QUIZ_GAMES } from '@/lib/quiz/registry/custom/knowledge';
import { shuffle } from '@/lib/utils';
import StoryBuilderResult from '@/components/game/quiz/screens/StoryBuilderResult';
import TriviaCategoriesQuestion from '@/components/game/quiz/screens/TriviaCategoriesQuestion';
import LifeCyclesQuestion from '@/components/game/quiz/screens/LifeCyclesQuestion';
import { STORY_TEMPLATES } from '@/lib/quiz/data/storyBuilderData';
import { TRIVIA_CAT_QUESTIONS } from '@/lib/quiz/data/trivia-categories';
import { LIFE_CYCLE_QUESTIONS } from '@/lib/quiz/data/life-cycles';
import { COLOR_MIXES } from '@/lib/quiz/data/color-mix';
import { nameLoneLetters } from '@/lib/quiz/spokenLetters';
import { hebrewLetterName } from '@/lib/constants/hebrewAlphabet';
import { stripNikud } from '@/lib/utils/hebrewText';

beforeEach(() => {
  speakMock.mockClear();
  cancelMock.mockClear();
  useQuizGameStore.getState().goToMenu();
  // The result card's celebration asks for the reduced-motion preference.
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {},
  }));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

// ── story-builder: the story is not read on over the next screen ────────────
describe('story-builder result', () => {
  it('stops reading the story on "סיפור חדש" or when the game is left', () => {
    vi.useFakeTimers();
    const story = STORY_TEMPLATES[0]!;
    const { unmount } = render(
      <StoryBuilderResult story={story} completedStory="הכלב שלנו רץ." spokenStory="הַכֶּלֶב שֶׁלָּנוּ רָץ." onRestart={() => {}} />,
    );
    act(() => { vi.advanceTimersByTime(500); }); // past the result card's double-tap guard
    fireEvent.click(screen.getByRole('button', { name: /קרא את הסיפור/ }));
    expect(speakMock).toHaveBeenCalledWith('הַכֶּלֶב שֶׁלָּנוּ רָץ.', { interrupt: true });
    cancelMock.mockClear();
    unmount();
    expect(cancelMock).toHaveBeenCalled();
  });
});

// ── trivia-categories: read by the question shell ───────────────────────────
describe('trivia-categories speech', () => {
  const q = TRIVIA_CAT_QUESTIONS[0]!;
  const renderQuestion = () => render(
    <TriviaCategoriesQuestion
      current={q} choices={q.answers.map((_, i) => String(i))} correctLabel={String(q.correctIndex)}
      difficulty="קל" streak={0}
      onSelect={(v) => useQuizGameStore.getState().selectAnswer(v, Number(v) === q.correctIndex)}
    />,
  );

  it('reads the question once, with a replay button', () => {
    vi.useFakeTimers();
    useQuizGameStore.getState().startQuiz('trivia-categories', 5);
    renderQuestion();
    act(() => { vi.advanceTimersByTime(400); });
    expect(speakMock).toHaveBeenCalledTimes(1);
    expect(speakMock).toHaveBeenCalledWith(q.questionNikud ?? q.question, { interrupt: true });

    fireEvent.click(screen.getByRole('button', { name: 'השמע את השאלה שוב' }));
    expect(speakMock).toHaveBeenCalledTimes(2);
  });

  it('stops reading the question when the child answers, so the wrong-answer phrase is heard', () => {
    vi.useFakeTimers();
    useQuizGameStore.getState().startQuiz('trivia-categories', 5);
    renderQuestion();
    act(() => { vi.advanceTimersByTime(400); });
    cancelMock.mockClear();
    fireEvent.click(screen.getByRole('button', { name: q.answers.find((_, i) => i !== q.correctIndex)! }));
    expect(cancelMock).toHaveBeenCalled();
  });

  it('the hook no longer reads the question on its own as well (it was read twice)', () => {
    const { result } = renderHook(() => useTriviaCategoriesGame());
    act(() => result.current.startGame('טבע', 'קל'));
    expect(speakMock).not.toHaveBeenCalled();
  });
});

// ── healthy-food: the picture is not the answer ─────────────────────────────
describe('healthy-food pictures', () => {
  // The food answers, as the emoji a child would recognise them by.
  const FOOD_EMOJI: Record<string, string> = {
    'ברוקולי': '🥦', 'שוקולד לבן': '🍫', 'גזר': '🥕', 'תפוח': '🍎', 'בננה': '🍌', 'מלפפון': '🥒', 'פלפל': '🫑',
  };

  it('no question shows its own answer as its picture', () => {
    const config = QUIZ_GAME_CONFIGS['healthy-food']!;
    for (const q of config.questions as { emoji: string; question: string }[]) {
      const answerEmoji = FOOD_EMOJI[config.getCorrectLabel(q)];
      expect(q.emoji, q.question).not.toBe(answerEmoji);
    }
  });
});

// ── color-mix: no wrong answer that also describes the mix ──────────────────
describe('color-mix choices', () => {
  // "-ish" shades: אדמדם for red + white (pink is reddish), לבנבן for yellow + white (cream is whitish).
  const SHADE_WORDS = ['אדמדם', 'לבנבן', 'צהבהב', 'ירקרק', 'כחלחל', 'שחרחר', 'סגלגל'];

  it('offers no "-ish" shade as a wrong answer', () => {
    for (const mix of COLOR_MIXES) {
      expect(mix.wrongOptions.filter((w) => SHADE_WORDS.includes(w)), mix.id).toEqual([]);
    }
  });
});

// ── letters in spoken questions are said by name ────────────────────────────
describe('letters read aloud', () => {
  const LONE_LETTER = /(?<![\u05D0-\u05EA\u0591-\u05C7'"\u05F3\u05F4\-\u05BE])[\u05D0-\u05EA](?![\u05D0-\u05EA\u0591-\u05C7'"\u05F3\u05F4\-\u05BE])/;
  const spoken = (config: QuizGameConfig, q: unknown) =>
    config.speakText ? config.speakText(q) : ((q as { question?: string }).question ?? '');

  it.each(Object.entries(QUIZ_GAME_CONFIGS))('%s never reads a bare letter', (game, config) => {
    for (const q of config!.questions) expect(spoken(config!, q), game).not.toMatch(LONE_LETTER);
  });

  it('names the letters ("שאחרי ג" → גִּימֶל), also after a prefix ("בין ד לו")', () => {
    expect(nameLoneLetters('מה האות שאחרי ג?')).toBe('מה האות שאחרי גִּימֶל?');
    expect(nameLoneLetters('איזו אות בין ד לו?')).toBe('איזו אות בֵּין דָּלֶת לְוָו?');
    expect(nameLoneLetters('מה האות בסדר ה-10 באלפבית?')).toBe('מה האות בסדר ה-10 באלפבית?');
  });

  it('"לאיזו אות שייכת הצורה ם?" does not say the answer aloud', () => {
    const config = QUIZ_GAME_CONFIGS['final-letters']!;
    const shapeQuestions = (config.questions as { question: string; answer: string }[]).filter((q) => q.question.includes('הצורה'));
    expect(shapeQuestions.length).toBeGreaterThan(0);
    for (const q of shapeQuestions) {
      expect(stripNikud(config.speakText!(q)), q.question).not.toContain(stripNikud(hebrewLetterName(q.answer)));
    }
  });
});

// ── life-cycles: mistakes count, every cycle starts fresh ───────────────────
describe('life-cycles', () => {
  const cycle = LIFE_CYCLE_QUESTIONS[0]!; // פרפר: ביצה → זחל → גולם → פרפר
  // Exact label match: "צפרדע" is also the start of "צפרדעון".
  const tile = (label: string) => screen.getAllByRole('button').find((b) => b.lastElementChild?.textContent === label)!;
  const tapInOrder = () => {
    for (const stage of cycle.stages) {
      fireEvent.click(tile(stage.label));
      act(() => { vi.advanceTimersByTime(400); });
    }
  };

  beforeEach(() => {
    vi.useFakeTimers();
    useQuizGameStore.getState().startQuiz('life-cycles', 5);
  });

  it('a cycle ordered without a wrong tap is reported as right', () => {
    const onComplete = vi.fn();
    render(<LifeCyclesQuestion key={cycle.id} current={cycle} onComplete={onComplete} />);
    tapInOrder();
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('a cycle with a wrong tap is reported as not right', () => {
    const onComplete = vi.fn();
    render(<LifeCyclesQuestion key={cycle.id} current={cycle} onComplete={onComplete} />);
    fireEvent.click(tile(cycle.stages[2]!.label));
    act(() => { vi.advanceTimersByTime(600); });
    tapInOrder();
    expect(onComplete).toHaveBeenCalledWith(false);
  });

  it('moves on to the next cycle after a cycle with mistakes too', () => {
    const { result } = renderHook(() => useLifeCyclesGame());
    act(() => result.current.startGame());
    act(() => result.current.completeLifeCycle(false));
    expect(useQuizGameStore.getState().score).toBe(0);
    render(<LifeCyclesQuestion key={result.current.current!.id} current={result.current.current!} onComplete={() => {}} />);
    expect(screen.getByText(/סידרת את כל השלבים/)).toBeTruthy();
    act(() => { vi.advanceTimersByTime(1300); });
    expect(useQuizGameStore.getState().index).toBe(1);
  });

  it('counts only first-try cycles on the result (was always 5 out of 5)', () => {
    const { result } = renderHook(() => useLifeCyclesGame());
    act(() => result.current.startGame());
    const total = useQuizGameStore.getState().total;
    for (let i = 0; i < total; i++) {
      act(() => result.current.completeLifeCycle(i % 2 === 0));
      act(() => useQuizGameStore.getState().nextQuestion());
    }
    expect(useQuizGameStore.getState().phase).toBe('result');
    expect(useQuizGameStore.getState().score).toBe(Math.ceil(total / 2));
  });

  it('the second tap of a double tap is not counted as a wrong tile', () => {
    const onComplete = vi.fn();
    render(<LifeCyclesQuestion key={cycle.id} current={cycle} onComplete={onComplete} />);
    fireEvent.click(tile(cycle.stages[0]!.label));
    fireEvent.click(tile(cycle.stages[3]!.label)); // the tile that slid under the finger
    act(() => { vi.advanceTimersByTime(400); });
    for (const stage of cycle.stages.slice(1)) {
      fireEvent.click(tile(stage.label));
      act(() => { vi.advanceTimersByTime(400); });
    }
    expect(onComplete).toHaveBeenCalledWith(true);
  });

  it('never lays the tiles out already in the answer order', () => {
    for (let i = 0; i < 60; i++) {
      const { unmount } = render(<LifeCyclesQuestion key={cycle.id} current={cycle} onComplete={() => {}} />);
      const order = screen.getAllByRole('button').map((b) => cycle.stages.findIndex((s) => b.lastElementChild?.textContent === s.label));
      expect(order).not.toEqual([0, 1, 2, 3]);
      unmount();
    }
  });

  it('a whole game: one cycle with a mistake ends "4 out of 5", and play again starts clean', async () => {
    vi.useRealTimers();
    const Game = KNOWLEDGE_QUIZ_GAMES['life-cycles']!;
    render(<Game />);
    fireEvent.click(screen.getByRole('button', { name: /בואו נסדר/ }));
    await screen.findByText('סדר את מחזור החיים:');
    vi.useFakeTimers();

    const total = useQuizGameStore.getState().total;
    for (let i = 0; i < total; i++) {
      const name = screen.getByText('סדר את מחזור החיים:').nextElementSibling!.textContent;
      const c = LIFE_CYCLE_QUESTIONS.find((q) => q.name === name)!;
      if (i === 0) {
        fireEvent.click(tile(c.stages[3]!.label));
        act(() => { vi.advanceTimersByTime(600); });
      }
      for (const stage of c.stages) {
        fireEvent.click(tile(stage.label));
        act(() => { vi.advanceTimersByTime(400); });
      }
      act(() => { vi.advanceTimersByTime(1300); });
    }
    expect(useQuizGameStore.getState().phase).toBe('result');
    expect(useQuizGameStore.getState().score).toBe(total - 1);
    expect(screen.getByText(`ענית נכון על ${total - 1} מתוך ${total} שאלות`)).toBeTruthy();

    act(() => { vi.advanceTimersByTime(500); }); // past the result card's double-tap guard
    fireEvent.click(screen.getByRole('button', { name: /שחק שוב/ }));
    expect(useQuizGameStore.getState()).toMatchObject({ phase: 'playing', index: 0, score: 0, isCorrect: null });
    expect(screen.getByText('לחץ על השלב הראשון:')).toBeTruthy();
  });

  it('asks for the next stage, not the first one, once the first is placed', () => {
    render(<LifeCyclesQuestion key={cycle.id} current={cycle} onComplete={() => {}} />);
    expect(screen.getByText('לחץ על השלב הראשון:')).toBeTruthy();
    fireEvent.click(tile(cycle.stages[0]!.label));
    expect(screen.getByText('לחץ על השלב הבא:')).toBeTruthy();
  });
});

// ── play again never reopens on the question still on screen ───────────────
describe('a new round', () => {
  it('avoidRepeatOpening swaps the shown question out of the first place', () => {
    expect(avoidRepeatOpening(['a', 'b', 'c'], 'a')).toEqual(['b', 'a', 'c']);
    expect(avoidRepeatOpening(['a', 'b', 'c'], 'c')).toEqual(['a', 'b', 'c']);
    expect(avoidRepeatOpening(['a'], 'a')).toEqual(['a']);
    expect(avoidRepeatOpening(['a', 'b'], null)).toEqual(['a', 'b']);
  });

  it('reset() does not open on the last question of the round just played', () => {
    const { result } = renderHook(() => useQuizSession<string>('science'));
    act(() => result.current.begin(['x', 'y']));
    act(() => result.current.answer('x', true));
    act(() => useQuizGameStore.getState().nextQuestion());
    expect(result.current.current).toBe('y');
    act(() => useQuizGameStore.getState().nextQuestion());
    expect(useQuizGameStore.getState().phase).toBe('result');
    act(() => result.current.reset(['y', 'x']));
    expect(result.current.current).toBe('x');
  });

  it('a 2-question category gets a fresh answer order on every replay', () => {
    const questions = [{ id: 1 }, { id: 2 }];
    const config: QuizGameConfig<{ id: number }> = {
      gameType: 'science', emoji: '🔬', title: '', description: '', theme: 'cyan',
      questions, questionsPerGame: 2,
      getChoices: (q) => shuffle([`right-${q.id}`, 'b', 'c', 'd']),
      isCorrect: (c, q) => c === `right-${q.id}`,
      getCorrectLabel: (q) => `right-${q.id}`,
      renderQuestion: () => null,
    };
    const { result } = renderHook(() => useGenericQuizGame(config));
    act(() => result.current.startGame());
    for (let round = 0; round < 20; round++) {
      // Play the round to its result screen.
      for (let i = 0; i < 2; i++) {
        act(() => result.current.selectAnswer(result.current.correctLabel));
        if (i === 0) act(() => useQuizGameStore.getState().nextQuestion());
      }
      const lastShown = result.current.current;
      const lastChoices = result.current.choices;
      act(() => useQuizGameStore.getState().nextQuestion());
      act(() => result.current.restart());
      expect(result.current.current).not.toBe(lastShown);
      expect(result.current.choices).not.toBe(lastChoices);
    }
  });
});
