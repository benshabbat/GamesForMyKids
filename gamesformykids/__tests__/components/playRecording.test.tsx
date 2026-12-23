// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';

vi.mock('next/navigation', () => ({ useRouter: () => ({ back: vi.fn(), push: vi.fn() }), useParams: () => ({}) }));
vi.mock('@/hooks/shared/auth/useAuth', () => ({ useAuth: () => ({ user: null }) }));
vi.mock('@/lib/utils/speech/speaker', () => ({
  speakHebrew: vi.fn(async () => true), cancelSpeech: vi.fn(), isSpeechEnabled: () => true, initSpeechAndAudio: vi.fn(),
}));

import PlayVisitRecorder from '@/components/game/PlayVisitRecorder';
import GameAchievementSync from '@/components/game/shared/GameAchievementSync';
import CategoryTrophySync from '@/components/game/shared/CategoryTrophySync';
import { useGameCompletion } from '@/hooks/shared/progress/useGameCompletion';
import { useQuizSession } from '@/lib/quiz/useQuizSession';
import { useProgressTrackingStore } from '@/lib/stores/progressTrackingStore';
import { useQuizGameStore } from '@/lib/stores/quizGameStore';
import { useUIStore } from '@/lib/stores/uiStore';
import { recordPlay } from '@/lib/utils/engagement/recordPlay';
import { GAME_CATEGORIES } from '@/lib/constants/gameCategories';
import { GamesRegistry } from '@/lib/registry/gamesRegistry';
import type { GameType } from '@/lib/types/core/base';
import { useMathRaceStore } from '@/app/games/math-race/mathRaceStore';
import { useLetterRaceStore } from '@/app/games/letter-race/letterRaceStore';
import { useBalloonPopStore } from '@/app/games/balloon-pop/balloonPopStore';
import MathRaceGame from '@/app/games/math-race/MathRaceGame';
import LetterRaceGame from '@/app/games/letter-race/LetterRaceGame';
import { useWordScrambleStore } from '@/app/games/word-scramble/wordScrambleStore';
import WordScrambleGame from '@/app/games/word-scramble/WordScrambleGame';
import BalloonPopGame from '@/app/games/balloon-pop/BalloonPopGame';

const sessions = () => useProgressTrackingStore.getState().allSessions;
const flushMicrotasks = () => act(async () => { await Promise.resolve(); });

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {} }));
  localStorage.clear();
  useProgressTrackingStore.setState({ allSessions: [] });
  useQuizGameStore.getState().goToMenu();
  useUIStore.setState({ notifications: [] });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('a visit to a game that never ends', () => {
  const Drawing = ({ onSave }: { onSave?: () => void }) => (
    <PlayVisitRecorder gameType="drawing"><button onClick={onSave}>ציור</button></PlayVisitRecorder>
  );
  const draw = (times: number) => { for (let i = 0; i < times; i++) fireEvent.pointerDown(screen.getByText('ציור')); };

  it('is recorded as one play when the child leaves after playing', async () => {
    const { unmount } = render(<Drawing />);
    draw(8);
    vi.advanceTimersByTime(30_000);
    unmount();
    await flushMicrotasks();
    expect(sessions()).toHaveLength(1);
    expect(sessions()[0]).toMatchObject({ gameType: 'drawing', duration: 30, totalAnswers: 0 });
  });

  it('is not recorded after only looking around', async () => {
    const quick = render(<Drawing />);
    draw(8);
    quick.unmount();
    const idle = render(<Drawing />);
    vi.advanceTimersByTime(60_000);
    draw(1);
    idle.unmount();
    await flushMicrotasks();
    expect(sessions()).toHaveLength(0);
  });

  it('is not recorded again when the game recorded its own result', async () => {
    const { unmount } = render(<Drawing onSave={() => recordPlay({ gameType: 'drawing', score: 5, durationSeconds: 20 })} />);
    draw(8);
    fireEvent.click(screen.getByText('ציור'));
    vi.advanceTimersByTime(30_000);
    unmount();
    await flushMicrotasks();
    expect(sessions()).toHaveLength(1);
  });

  it('is recorded once when the tab is closed', () => {
    render(<Drawing />);
    draw(8);
    vi.advanceTimersByTime(30_000);
    window.dispatchEvent(new Event('pagehide'));
    window.dispatchEvent(new Event('pagehide'));
    expect(sessions()).toHaveLength(1);
  });
});

describe('games that save a result', () => {
  it('are recorded for a child who is not signed in', async () => {
    const { result } = renderHook(() => useGameCompletion('snake'));
    await act(async () => { await result.current.saveGameResult({ score: 12, level: 2, durationSeconds: 40 }); });
    expect(sessions()).toHaveLength(1);
    expect(sessions()[0]).toMatchObject({ gameType: 'snake', score: 12, level: 2, duration: 40 });
  });

  // Several components of these games read the same hook; only one of them may save.
  it.each([
    ['math-race', MathRaceGame, useMathRaceStore, 'dead'],
    ['letter-race', LetterRaceGame, useLetterRaceStore, 'dead'],
    ['word-scramble', WordScrambleGame, useWordScrambleStore, 'results'],
    ['balloon-pop', BalloonPopGame, useBalloonPopStore, 'result'],
  ] as const)('%s is recorded once per game', (gameType, Game, store, endPhase) => {
    const { getState, setState } = store as unknown as { getState: () => { startGame: () => void }; setState: (s: object) => void };
    render(<Game />);
    act(() => { getState().startGame(); });
    act(() => { setState({ phase: 'playing' }); });
    act(() => { setState({ phase: endPhase }); });
    expect(sessions().map((s) => s.gameType)).toEqual([gameType]);
  });
});

describe('quiz rounds', () => {
  const play = () => renderHook(() => useQuizSession<string>('trivia'));

  it('a finished round is recorded once, with its answers and the points shown', () => {
    const { result, unmount } = play();
    act(() => result.current.begin(['q1', 'q2']));
    act(() => result.current.answer('a', true));
    act(() => useQuizGameStore.getState().nextQuestion());
    act(() => result.current.answer('b', false));
    act(() => useQuizGameStore.getState().nextQuestion());
    unmount();
    expect(sessions()).toHaveLength(1);
    expect(sessions()[0]).toMatchObject({ gameType: 'trivia', score: 10, correctAnswers: 1, totalAnswers: 2, accuracy: 50 });
  });

  it('a round left in the middle is recorded with the answers given', () => {
    const { result, unmount } = play();
    act(() => result.current.begin(['q1', 'q2', 'q3']));
    act(() => result.current.answer('a', true));
    unmount();
    expect(sessions()).toHaveLength(1);
    expect(sessions()[0]).toMatchObject({ correctAnswers: 1, totalAnswers: 1 });
  });

  it('closing the tab records the round itself, not a play without answers', () => {
    const { result } = play();
    render(<PlayVisitRecorder gameType="trivia"><button>x</button></PlayVisitRecorder>);
    act(() => result.current.begin(['q1', 'q2']));
    act(() => result.current.answer('a', true));
    for (let i = 0; i < 8; i++) fireEvent.pointerDown(screen.getByText('x'));
    vi.advanceTimersByTime(30_000);
    act(() => { window.dispatchEvent(new Event('pagehide')); });
    expect(sessions()).toHaveLength(1);
    expect(sessions()[0]).toMatchObject({ totalAnswers: 1 });
  });

  it('opening a quiz without answering records nothing', () => {
    const { result, unmount } = play();
    act(() => result.current.begin(['q1']));
    unmount();
    expect(sessions()).toHaveLength(0);
  });
});

describe('after a play is recorded', () => {
  it('achievements are still checked once the history is full', () => {
    for (let i = 0; i < 200; i++) recordPlay({ gameType: 'animals', durationSeconds: 1 });
    render(<GameAchievementSync />);
    act(() => { recordPlay({ gameType: 'animals', durationSeconds: 1 }); });
    expect(useUIStore.getState().notifications.some((n) => n.message.includes('משחקן ראשון'))).toBe(true);
  });

  it('the trophy appears when the last game of a category is played', async () => {
    vi.useRealTimers();
    const available = new Set(GamesRegistry.getAllGameRegistrations().filter((g) => g.available).map((g) => String(g.id)));
    const ids = GAME_CATEGORIES['math']!.gameIds.filter((id) => available.has(id)) as GameType[];
    for (const id of ids.slice(1)) recordPlay({ gameType: id, durationSeconds: 1 });
    render(<CategoryTrophySync />);
    act(() => { recordPlay({ gameType: ids[0]!, durationSeconds: 1 }); });
    expect(await screen.findByText(GAME_CATEGORIES['math']!.title)).toBeTruthy();
    fireEvent.click(screen.getByText('המשך'));
    expect(screen.queryByText(GAME_CATEGORIES['math']!.title)).toBeNull();
  });
});
