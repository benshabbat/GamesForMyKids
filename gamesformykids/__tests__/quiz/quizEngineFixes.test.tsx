// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';

// The menu card's home link reads the router.
vi.mock('next/navigation', () => ({ useRouter: () => ({ back: vi.fn(), push: vi.fn() }), useParams: () => ({}) }));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResult: vi.fn(), saveGameResultRef: { current: vi.fn() } }),
}));
vi.mock('@/lib/utils/speech/speaker', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  speakHebrew: vi.fn(),
  cancelSpeech: vi.fn(),
}));
vi.mock('@/lib/utils/speech/enhancedSpeechUtils', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  speak: vi.fn(),
  speakHebrew: vi.fn(),
  cancelSpeech: vi.fn(),
}));

import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { useGameStore } from '@/lib/stores/gameStore';
import { useGameTypeStore } from '@/lib/stores/gameTypeStore';
import { useQuizSession } from '@/lib/quiz/useQuizSession';
import { useScienceGame } from '@/lib/quiz/useScienceGame';
import { useTriviaCategoriesGame } from '@/lib/quiz/useTriviaCategoriesGame';
import { useRiddlesProGame } from '@/lib/quiz/useRiddlesProGame';
import { useWordChainGame } from '@/lib/quiz/useWordChainGame';
import { useStoryBuilderGame } from '@/lib/quiz/useStoryBuilderGame';
import { useSoundQuizGame } from '@/app/games/sound-quiz/useSoundQuizGame';
import { QUIZ_GAME_CONFIGS } from '@/lib/quiz/quizGameConfigs';
import { LANGUAGE_QUIZ_GAMES } from '@/lib/quiz/registry/custom/language';
import { QuizMenuScreen } from '@/components/game/quiz/QuizMenuScreen';
import QuizQuestionCard from '@/components/game/quiz/QuizQuestionCard';
import ScienceQuestion from '@/components/game/quiz/screens/ScienceQuestion';
import TriviaQuestion from '@/components/game/quiz/screens/TriviaQuestion';
import TriviaCategoriesQuestion from '@/components/game/quiz/screens/TriviaCategoriesQuestion';
import TransportQuestion from '@/app/games/transport/components/TransportQuestion';
import SoccerAnswerGrid from '@/app/games/soccer/components/SoccerAnswerGrid';
import { SCIENCE_QUESTIONS } from '@/lib/quiz/data/science';
import { TRIVIA_QUESTIONS } from '@/lib/quiz/data/trivia';
import { TRIVIA_CAT_QUESTIONS } from '@/lib/quiz/data/trivia-categories';
import { TRANSPORT_QUESTIONS } from '@/app/games/transport/data/transport';
import { SOCCER_QUESTIONS } from '@/lib/quiz/data/soccer';
import { RIDDLES_PRO } from '@/lib/quiz/data/riddles-pro';
import { SOUND_CLIPS } from '@/app/games/sound-quiz/data/soundClips';
import { stripNikud } from '@/lib/utils/hebrewText';

const RUNS = 40;

beforeEach(() => {
  useQuizGameStore.getState().goToMenu();
  useGameStore.setState({ highScores: {} });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

// ── 1. answers are shuffled once per question ───────────────────────────────
describe('answer order', () => {
  it('category quizzes put the right answer in different places, and keep the order while answering', () => {
    const { result, rerender } = renderHook(() => useScienceGame());
    const positions = new Set<number>();
    for (let i = 0; i < RUNS; i++) {
      act(() => result.current.startGame('all'));
      positions.add(result.current.choices.indexOf(result.current.correctLabel));
    }
    expect(positions.size).toBeGreaterThan(1);

    const before = result.current.choices;
    rerender();
    expect(result.current.choices).toBe(before);
    const wrong = before.find((c) => c !== result.current.correctLabel)!;
    act(() => result.current.selectAnswer(wrong));
    expect(result.current.choices).toBe(before);
  });

  it('trivia-categories no longer always has the right answer first', () => {
    const { result } = renderHook(() => useTriviaCategoriesGame());
    const positions = new Set<number>();
    for (let i = 0; i < RUNS; i++) {
      act(() => result.current.startGame('טבע', 'קל'));
      positions.add(result.current.choices.indexOf(result.current.correctLabel));
    }
    expect(positions.size).toBeGreaterThan(1);
  });

  it.each(['sports-quiz', 'continents', 'family', 'healthy-food'] as const)('%s shuffles its answers', (game) => {
    const config = QUIZ_GAME_CONFIGS[game]!;
    const q = config.questions[0]!;
    const correct = config.getCorrectLabel(q);
    const positions = new Set(Array.from({ length: RUNS }, () => config.getChoices(q).indexOf(correct)));
    expect(positions.size).toBeGreaterThan(1);
  });

  function answerOrder() {
    return screen.getAllByRole('button').map((b) => b.textContent!.replace(/^[✅❌] /, ''));
  }

  it('QuizQuestionCard (holidays, tzadikim) shuffles the display but reports original indices', () => {
    const answers = ['א', 'ב', 'ג', 'ד'];
    const positions = new Set<number>();
    for (let i = 0; i < RUNS; i++) {
      const { unmount } = render(
        <QuizQuestionCard question="?" answers={answers} correctIndex={0} selected={null} isCorrect={null}
          onSelect={() => {}} onNext={() => {}} isLast={false} accentGradient="" />,
      );
      positions.add(answerOrder().indexOf('א'));
      unmount();
    }
    expect(positions.size).toBeGreaterThan(1);

    const onSelect = vi.fn();
    const { rerender } = render(
      <QuizQuestionCard question="?" answers={answers} correctIndex={0} selected={null} isCorrect={null}
        onSelect={onSelect} onNext={() => {}} isLast={false} accentGradient="" />,
    );
    const order = answerOrder();
    fireEvent.click(screen.getByRole('button', { name: 'ג' }));
    expect(onSelect).toHaveBeenCalledWith(2);
    rerender(
      <QuizQuestionCard question="?" answers={answers} correctIndex={0} selected={2} isCorrect={false}
        onSelect={onSelect} onNext={() => {}} isLast={false} accentGradient="" />,
    );
    expect(answerOrder().slice(0, 4)).toEqual(order);
  });

  it('transport and soccer grids shuffle the answers and still report the original index', () => {
    const tq = TRANSPORT_QUESTIONS[0]!;
    const sq = SOCCER_QUESTIONS[0]!;
    const tPos = new Set<number>();
    const sPos = new Set<number>();
    for (let i = 0; i < RUNS; i++) {
      const t = render(
        <TransportQuestion currentQuestion={tq} onSelect={() => {}} index={0} total={10} score={0}
          selected={null} isCorrect={false} phase="playing" onNext={() => {}} />,
      );
      tPos.add(screen.getAllByRole('button').map((b) => b.textContent).indexOf(tq.answers[tq.correctIndex]!));
      t.unmount();
      const s = render(<SoccerAnswerGrid current={sq} onSelect={() => {}} />);
      sPos.add(screen.getAllByRole('button').map((b) => b.textContent).indexOf(sq.answers[sq.correctIndex]!));
      s.unmount();
    }
    expect(tPos.size).toBeGreaterThan(1);
    expect(sPos.size).toBeGreaterThan(1);

    const onSelect = vi.fn();
    render(<SoccerAnswerGrid current={sq} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole('button', { name: sq.answers[sq.correctIndex]! }));
    expect(onSelect).toHaveBeenCalledWith(sq.correctIndex);
  });
});

// ── 2. the wrong-answer message names the answer, not its index ─────────────
describe('wrong-answer message', () => {
  const cases = [
    ['science', SCIENCE_QUESTIONS[0]!, (p: Props) => <ScienceQuestion {...p} current={SCIENCE_QUESTIONS[0]!} />],
    ['trivia', TRIVIA_QUESTIONS[0]!, (p: Props) => <TriviaQuestion {...p} current={TRIVIA_QUESTIONS[0]!} />],
    ['trivia-categories', TRIVIA_CAT_QUESTIONS[0]!, (p: Props) => (
      <TriviaCategoriesQuestion {...p} current={TRIVIA_CAT_QUESTIONS[0]!} difficulty="קל" streak={0} />
    )],
  ] as const;
  type Props = { choices: string[]; correctLabel: string; onSelect: (v: string) => void };

  it.each(cases)('%s shows the right answer text', (game, q, renderScreen) => {
    useQuizGameStore.getState().startQuiz(game, 10);
    render(renderScreen({
      choices: q.answers.map((_, i) => String(i)),
      correctLabel: String(q.correctIndex),
      onSelect: (v) => useQuizGameStore.getState().selectAnswer(v, Number(v) === q.correctIndex),
    }));
    const wrong = q.answers.find((_, i) => i !== q.correctIndex)!;
    fireEvent.click(screen.getByRole('button', { name: wrong }));
    // Whole-paragraph text: an answer like "60-100" sits in its own left-to-right span (MathText).
    const expected = `כמעט! 💙 הנכון: ${q.answers[q.correctIndex]}`;
    expect(screen.getByText((_, el) => el?.tagName === 'P' && el.textContent === expected)).toBeTruthy();
    expect(screen.queryByText(/הנכון: \d$/)).toBeNull();
  });
});

// ── 3 + 4. scores on the result screen and the menu ─────────────────────────
describe('quiz scores', () => {
  it('a finished quiz records the points the result screen shows as the menu best score', () => {
    const { result } = renderHook(() => useQuizSession<string>('trivia'));
    act(() => result.current.begin(['q1', 'q2']));
    for (let i = 0; i < 2; i++) {
      act(() => result.current.answer('x', true));
      act(() => useQuizGameStore.getState().nextQuestion());
    }
    expect(useGameStore.getState().highScores['trivia']).toBe(20);

    act(() => useGameTypeStore.getState().setCurrentGameType('trivia'));
    render(<QuizMenuScreen emoji="🎯" title="ידע כללי" description="" theme="amber" onStart={() => {}} />);
    expect(screen.getByText(/השיא שלך: 20/)).toBeTruthy();
  });

  it('riddles-pro records the 1–3 points per riddle it awarded', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useRiddlesProGame());
    act(() => result.current.startGame());
    const total = useQuizGameStore.getState().total;
    for (let i = 0; i < total; i++) {
      act(() => result.current.selectAnswer(result.current.current!.answer));
      act(() => { vi.advanceTimersByTime(1800); });
    }
    expect(useQuizGameStore.getState().phase).toBe('result');
    expect(useGameStore.getState().highScores['riddles-pro']).toBe(total * 3);
  });

  it('riddles-pro result screen shows the points earned, not correct answers × 10', async () => {
    // The result screen's celebration asks for the reduced-motion preference.
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {},
    }));
    const Game = LANGUAGE_QUIZ_GAMES['riddles-pro']!;
    render(<Game />);
    fireEvent.click(screen.getByRole('button', { name: /בואו ניגש/ }));
    await screen.findByText('💡 ענה עכשיו');

    vi.useFakeTimers();
    const total = useQuizGameStore.getState().total;
    for (let i = 0; i < total; i++) {
      const riddle = RIDDLES_PRO.find((r) => screen.queryByText(r.riddle))!;
      fireEvent.click(screen.getByText('💡 ענה עכשיו'));
      act(() => { vi.advanceTimersByTime(500); });
      fireEvent.click(screen.getByRole('button', { name: stripNikud(riddle.answer) }));
      act(() => { vi.advanceTimersByTime(1800); });
    }

    expect(useQuizGameStore.getState().phase).toBe('result');
    expect(screen.getAllByText(String(total * 3)).length).toBeGreaterThan(0);
    expect(screen.queryByText(String(total * 10))).toBeNull();
  });
});

// ── 5, 6, 9. a double tap is one tap ────────────────────────────────────────
describe('double taps', () => {
  /** Starts word-chain games until the first correct word does not end the chain. */
  function wordChainAfterOneCorrectWord() {
    const hook = renderHook(() => useWordChainGame());
    for (let attempt = 0; attempt < 50; attempt++) {
      act(() => hook.result.current.startGame());
      const { choices, lastLetter } = hook.result.current;
      act(() => hook.result.current.selectAnswer(choices.find((c) => c[0] === lastLetter)!));
      if (hook.result.current.phase === 'playing') return hook;
    }
    throw new Error('no playable word chain');
  }

  it('word-chain ignores the second tap of a double tap on a correct word', () => {
    vi.useFakeTimers();
    const { result } = wordChainAfterOneCorrectWord();
    const wrong = result.current.choices.find((c) => c[0] !== result.current.lastLetter)!;

    act(() => result.current.selectAnswer(wrong));
    expect(result.current.phase).toBe('playing');
    expect(result.current.score).toBe(1);

    act(() => { vi.advanceTimersByTime(500); });
    act(() => result.current.selectAnswer(wrong));
    expect(result.current.phase).toBe('result');
  });

  it('word-chain offers exactly one word that starts with the needed letter', () => {
    const { result } = renderHook(() => useWordChainGame());
    for (let i = 0; i < RUNS; i++) {
      act(() => result.current.startGame());
      const { choices, lastLetter } = result.current;
      expect(choices.filter((c) => c[0] === lastLetter), choices.join(' / ')).toHaveLength(1);
    }
  });

  it('riddles-pro: the tap after "ענה עכשיו" or a clue is not an answer or a second clue', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useRiddlesProGame());
    act(() => result.current.startGame());

    act(() => { result.current.revealClue(); });
    act(() => { result.current.revealClue(); });
    expect(result.current.cluesRevealed).toBe(1);

    act(() => { vi.advanceTimersByTime(500); });
    act(() => result.current.showAnswers());
    act(() => result.current.selectAnswer(result.current.current!.answer));
    expect(result.current.lastCorrect).toBeNull();

    act(() => { vi.advanceTimersByTime(500); });
    act(() => result.current.selectAnswer(result.current.current!.answer));
    expect(result.current.lastCorrect).toBe(true);
    expect(result.current.lastPoints).toBe(2);
  });

  it('story-builder fills one blank per double tap', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useStoryBuilderGame());
    act(() => result.current.startGame());
    const [first, second] = result.current.currentBlank!.options;

    act(() => result.current.selectWord(first!));
    act(() => result.current.selectWord(second!));
    expect(result.current.filledWords).toEqual([first]);

    act(() => { vi.advanceTimersByTime(500); });
    act(() => result.current.selectWord(result.current.currentBlank!.options[0]!));
    expect(result.current.filledWords).toHaveLength(2);
  });
});

// ── 7. play again keeps the chosen category ─────────────────────────────────
describe('sound-quiz restart', () => {
  it('replays the category the child picked', () => {
    const { result } = renderHook(() => useSoundQuizGame());
    act(() => result.current.startGame('animals'));
    act(() => result.current.restart());
    const animals = SOUND_CLIPS.filter((c) => c.category === 'animals');
    expect(useQuizGameStore.getState().total).toBe(Math.min(15, animals.length));
    expect(result.current.current!.clip.category).toBe('animals');
  });
});
