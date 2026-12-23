// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

const { speak } = vi.hoisted(() => ({ speak: vi.fn(async (_text: string) => true) }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ back: vi.fn(), push: vi.fn() }), useParams: () => ({}) }));
vi.mock('@/lib/utils/speech/speaker', () => ({
  speakHebrew: speak, cancelSpeech: vi.fn(), isSpeechEnabled: () => true, initSpeechAndAudio: vi.fn(),
}));

import { CategoryIndexedQuestion } from '@/components/game/quiz';
import TriviaQuestion from '@/components/game/quiz/screens/TriviaQuestion';
import ScienceQuestion from '@/components/game/quiz/screens/ScienceQuestion';
import HumanBodyQuestion from '@/components/game/quiz/screens/HumanBodyQuestion';
import CityBuilderStage from '@/components/game/quiz/screens/CityBuilderStage';
import SoccerQuestion from '@/app/games/soccer/components/SoccerQuestion';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { TRIVIA_QUESTIONS } from '@/lib/quiz/data/trivia';
import { SCIENCE_QUESTIONS } from '@/lib/quiz/data/science';
import { NATURE_QUESTIONS } from '@/lib/quiz/data/nature';
import { ISRAEL_QUESTIONS } from '@/lib/quiz/data/israel';
import { BODY_QUESTIONS } from '@/lib/quiz/data/body';
import { SOCCER_QUESTIONS } from '@/lib/quiz/data/soccer';
import { CITY_BUILDER_QUESTIONS } from '@/lib/quiz/data/city-builder';

const indices = ['0', '1', '2', '3'];
const noop = () => {};
const [trivia, science, nature, israel, body, soccer, city] = [
  TRIVIA_QUESTIONS[0]!, SCIENCE_QUESTIONS[0]!, NATURE_QUESTIONS[0]!, ISRAEL_QUESTIONS[0]!,
  BODY_QUESTIONS[0]!, SOCCER_QUESTIONS[0]!, CITY_BUILDER_QUESTIONS[0]!,
];

const SCREENS = {
  trivia: [<TriviaQuestion key="t" current={trivia} choices={indices} correctLabel="1" onSelect={noop} />, trivia.question],
  science: [<ScienceQuestion key="s" current={science} choices={indices} correctLabel="1" onSelect={noop} />, science.question],
  nature: [<CategoryIndexedQuestion key="n" current={nature} choices={indices} correctLabel="1" onSelect={noop} theme="green" />, nature.question],
  israel: [<CategoryIndexedQuestion key="i" current={israel} choices={indices} correctLabel="1" onSelect={noop} theme="blue" />, israel.question],
  'human-body': [<HumanBodyQuestion key="b" currentQuestion={body} choices={[body.function]} onSelect={noop} />, `מה התפקיד של ${body.part}?`],
  soccer: [<SoccerQuestion key="c" current={soccer} showGoal={false} onSelect={noop} />, soccer.question],
  'city-builder': [<CityBuilderStage key="y" current={city} choices={[city.answer, ...city.wrongOptions]} onSelect={noop} />, city.question],
} as const;

beforeEach(() => {
  vi.useFakeTimers();
  speak.mockClear();
  useQuizGameStore.getState().startQuiz('trivia', 3);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  useQuizGameStore.getState().goToMenu();
});

describe('quizzes for children who cannot read yet', () => {
  it.each(Object.keys(SCREENS) as (keyof typeof SCREENS)[])('%s reads the question, and again on request', (game) => {
    const [screenEl, question] = SCREENS[game];
    render(screenEl);
    act(() => { vi.advanceTimersByTime(400); });
    expect(speak.mock.calls.map(([t]) => t)).toEqual([question]);

    fireEvent.click(screen.getByRole('button', { name: 'השמע את השאלה שוב' }));
    expect(speak).toHaveBeenCalledTimes(2);
  });
});

describe('quiz topics a child can pick', () => {
  const POOLS = {
    trivia: [TRIVIA_QUESTIONS, 'category'], science: [SCIENCE_QUESTIONS, 'topic'], nature: [NATURE_QUESTIONS, 'category'],
    israel: [ISRAEL_QUESTIONS, 'category'], soccer: [SOCCER_QUESTIONS, 'category'], 'human-body': [BODY_QUESTIONS, 'category'],
  } as const;

  it.each(Object.keys(POOLS) as (keyof typeof POOLS)[])('%s: every topic has at least five questions', (game) => {
    const [questions, field] = POOLS[game];
    const counts = new Map<string, number>();
    for (const q of questions as readonly object[]) {
      const topic = (q as Record<string, string>)[field]!;
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
    for (const [topic, n] of counts) expect(n, topic).toBeGreaterThanOrEqual(5);
  });

  it.each(['trivia', 'science', 'nature', 'israel', 'soccer'] as const)('%s: unique ids and questions, four different answers', (game) => {
    const questions = POOLS[game][0] as readonly { id: string | number; question: string; answers: readonly string[]; correctIndex: number }[];
    expect(new Set(questions.map((q) => q.id)).size).toBe(questions.length);
    expect(new Set(questions.map((q) => q.question)).size).toBe(questions.length);
    for (const q of questions) {
      expect(new Set(q.answers).size, q.question).toBe(4);
      expect(q.answers[q.correctIndex], q.question).toBeDefined();
      // In a right-to-left line a bare leading minus jumps behind the number ("10°C-").
      for (const answer of q.answers) expect(answer, q.question).not.toMatch(/^[-−]\d/);
    }
  });
});
