// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useBaseGame } from '@/hooks/shared/game-state/useBaseGame';
import { useGameOptions } from '@/hooks/shared/game-state/useGameOptions';
import { cardDifficultyConstants } from '@/hooks/shared/game-state/baseGameHelpers';
import { useNumericQuizRuntime } from '@/hooks/games/useNumericQuizRuntime';
import { useMathGame } from '@/app/games/math/hooks/useMathGame';
import { useCountingGame } from '@/app/games/counting/useCountingGame';
import { useRecordedSoundGame } from '@/hooks/games/useRecordedSoundGame';
import { useGameProgressStore } from '@/lib/stores/gameProgressStore';
import { useGameSessionStore } from '@/lib/stores/gameSessionStore';
import { useGameStore } from '@/lib/stores/gameStore';
import { useGameTypeStore } from '@/lib/stores/gameTypeStore';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';
import { useMathChallengeStore } from '@/lib/stores/mathChallengeStore';
import { useProgressTrackingStore } from '@/lib/stores/progressTrackingStore';
import type { BaseGameItem } from '@/lib/types/core/base';
import type { DifficultyLevel } from '@/lib/types/games/base';

const { speakHebrew, cancelSpeech, saveRef, stopSoundFile } = vi.hoisted(() => ({
  speakHebrew: vi.fn(async (_text: string) => true),
  cancelSpeech: vi.fn(),
  saveRef: { current: vi.fn() },
  stopSoundFile: vi.fn(),
}));

vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => ({
  speakHebrew,
  cancelSpeech,
  isSpeechEnabled: () => true,
  speak: vi.fn(),
  initSpeechAndAudio: vi.fn(),
}));
vi.mock('@/lib/utils/audio/playSoundFile', () => ({
  playSoundFile: vi.fn(async () => {}),
  preloadSoundFiles: vi.fn(),
  stopSoundFile,
}));
vi.mock('@/lib/utils/game/audioUtils', () => ({ playSuccessSound: vi.fn(), playMemorySuccessSound: vi.fn() }));
vi.mock('@/hooks/shared/audio/useGameAudio', () => ({
  useGameAudio: () => ({ speechEnabled: true, audioContext: null, playSuccessSound: () => {} }),
}));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResultRef: saveRef }),
}));

const ITEMS: BaseGameItem[] = ['🐶', '🐱', '🐮', '🐷', '🐸', '🐵'].map((emoji, i) => ({
  name: `item${i}`, hebrew: `פריט${i}`, english: `item${i}`, emoji, color: 'bg-blue-500',
}));

const spoken = () => speakHebrew.mock.calls.map(([text]) => text);
const session = () => useGameSessionStore.getState();
const progress = () => useGameProgressStore.getState();

function renderCardGame() {
  return renderHook(() =>
    useBaseGame({
      gameType: 'animals',
      items: ITEMS,
      pronunciations: {},
      gameConstants: cardDifficultyConstants('medium'),
      distinctVisuals: true,
    }),
  );
}

type CardGame = ReturnType<typeof renderCardGame>['result'];

async function start(result: CardGame) {
  await act(async () => {
    const started = result.current.startGame();
    await vi.advanceTimersByTimeAsync(3000);
    await started;
  });
}

/** Taps a card; the answer's feedback is left running (celebration, next item). */
function tap(result: CardGame, item: BaseGameItem) {
  let pending!: Promise<void>;
  act(() => { pending = Promise.resolve(result.current.handleItemClick(item)); });
  return pending;
}

const wrongOption = () => session().options.find((o) => o.name !== session().currentChallenge!.name)!;

beforeEach(() => {
  vi.useFakeTimers();
  speakHebrew.mockClear();
  cancelSpeech.mockClear();
  saveRef.current = vi.fn();
  progress().resetProgress();
  session().resetSession();
  useGameStore.setState({ highScores: {}, gameType: null, score: 0, level: 1 });
  useProgressTrackingStore.setState({ allSessions: [] });
  useGameDifficulty.setState({ difficulty: 'medium' });
});

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

describe('card game (useBaseGame)', () => {
  it('leaving the page during the celebration neither sets nor says the next item', async () => {
    const { result, unmount } = renderCardGame();
    await start(result);
    const asked = session().currentChallenge!;

    const pending = tap(result, asked);
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(session().showCelebration).toBe(true);

    speakHebrew.mockClear();
    unmount();
    expect(cancelSpeech).toHaveBeenCalled();
    await act(async () => { await vi.advanceTimersByTimeAsync(5000); await pending; });

    expect(session().currentChallenge).toBe(asked);
    expect(spoken().filter((t) => t.startsWith('פריט'))).toEqual([]);
  });

  it('a newer tap takes over: the older wrong answer does not say the item again', async () => {
    const { result } = renderCardGame();
    await start(result);
    const asked = session().currentChallenge!;
    const wrong = wrongOption();
    speakHebrew.mockClear();

    const first = tap(result, wrong);
    const second = tap(result, wrong);
    await act(async () => { await vi.advanceTimersByTimeAsync(3000); await first; await second; });

    expect(spoken().filter((t) => t === asked.name)).toHaveLength(1);
  });

  it('counts every answer in the progress store (speed mode reads it)', async () => {
    const { result } = renderCardGame();
    await start(result);
    const wrong = tap(result, wrongOption());
    await act(async () => { await vi.advanceTimersByTimeAsync(1000); await wrong; });
    const right = tap(result, session().currentChallenge!);
    await act(async () => { await vi.advanceTimersByTimeAsync(5000); await right; });

    expect(progress().attempts).toBe(2);
    expect(progress().correctAnswers).toBe(1);
    expect(progress().streakCount).toBe(1);
    expect(progress().score).toBe(10);
  });

  it('records the played session for the parent when the page is left', async () => {
    const { result, unmount } = renderCardGame();
    await start(result);
    const right = tap(result, session().currentChallenge!);
    await act(async () => { await vi.advanceTimersByTimeAsync(5000); await right; });
    unmount();

    const sessions = useProgressTrackingStore.getState().allSessions;
    expect(sessions).toHaveLength(1);
    expect(sessions[0]).toMatchObject({ gameType: 'animals', correctAnswers: 1, totalAnswers: 1, accuracy: 100 });
  });

  it('opens each game on other items, not always on the first four of the deck', async () => {
    const opened = new Set<string>();
    for (let i = 0; i < 25; i++) {
      const { result, unmount } = renderCardGame();
      await start(result);
      expect(session().options).toHaveLength(4);
      expect(session().options.map((o) => o.name)).toContain(session().currentChallenge!.name);
      session().options.forEach((o) => opened.add(o.name));
      unmount();
    }
    expect(opened.size).toBe(ITEMS.length);
  });

  it('keeps the dealt items through the game: the next question comes from the same opening four', async () => {
    const { result } = renderCardGame();
    await start(result);
    const opening = session().options.map((o) => o.name).sort();
    const right = tap(result, session().currentChallenge!);
    await act(async () => { await vi.advanceTimersByTimeAsync(5000); await right; });
    expect(session().options.map((o) => o.name).sort()).toEqual(opening);
  });

  it('an answer still celebrating when the game is finished does not raise the next game’s level', async () => {
    const { result } = renderCardGame();
    await start(result);
    const pending = tap(result, session().currentChallenge!);
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    act(() => { result.current.resetGame(); });
    await act(async () => { await vi.advanceTimersByTimeAsync(5000); await pending; });
    expect(progress().level).toBe(1);
  });

  it('does not record a session without answers', async () => {
    const { result, unmount } = renderCardGame();
    await start(result);
    unmount();
    expect(useProgressTrackingStore.getState().allSessions).toHaveLength(0);
  });

  it('finishing during a celebration ends the game with that answer in the best score', async () => {
    const { result } = renderCardGame();
    await start(result);
    const pending = tap(result, session().currentChallenge!);
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });

    act(() => { result.current.resetGame(); });
    await act(async () => { await vi.advanceTimersByTimeAsync(5000); await pending; });

    expect(progress().isGameActive).toBe(false);
    expect(useGameStore.getState().highScores.animals).toBe(10);
    expect(saveRef.current).toHaveBeenCalledWith(expect.objectContaining({ score: 10 }));
    // The pending round must not bring a challenge back onto the start screen.
    expect(session().currentChallenge).toBeNull();
  });

  it('a sound game stops its recording when the child finishes', () => {
    useGameTypeStore.setState({ gameItems: ITEMS });
    const { result } = renderHook(() => useRecordedSoundGame('nature-sounds'));
    stopSoundFile.mockClear();
    act(() => { result.current.resetGame(); });
    expect(stopSoundFile).toHaveBeenCalledTimes(1);
  });

  it('offers the missed items for review after finishing', async () => {
    const { result } = renderCardGame();
    await start(result);
    for (let i = 0; i < 2; i++) {
      const wrong = tap(result, wrongOption());
      await act(async () => { await vi.advanceTimersByTimeAsync(1000); await wrong; });
      const right = tap(result, session().currentChallenge!);
      await act(async () => { await vi.advanceTimersByTimeAsync(5000); await right; });
    }
    act(() => { result.current.resetGame(); });
    expect(result.current.lastMistakeItems.length).toBeGreaterThanOrEqual(1);
  });
});

describe('difficulty in the card games', () => {
  it('easy keeps three answer cards for the whole game', () => {
    const easy = cardDifficultyConstants('easy');
    const items = Array.from({ length: 12 }, (_, i) => ({ ...ITEMS[0]!, name: `n${i}`, emoji: String(i) }));
    const { result } = renderHook(() =>
      useGameOptions({
        allItems: items, level: 20, baseCount: easy.BASE_COUNT, optionsCount: easy.OPTIONS_COUNT,
        increment: easy.INCREMENT, levelThreshold: easy.LEVEL_THRESHOLD, distinctVisuals: true,
      }),
    );
    expect(result.current.availableItems.length).toBeGreaterThan(3);
    expect(result.current.getOptionsForChallenge(result.current.availableItems[5]!)).toHaveLength(3);
  });

  it('medium and hard show four cards', () => {
    expect(cardDifficultyConstants('medium').OPTIONS_COUNT).toBe(4);
    expect(cardDifficultyConstants('hard').OPTIONS_COUNT).toBe(4);
    expect(cardDifficultyConstants('hard').BASE_COUNT).toBeGreaterThan(cardDifficultyConstants('medium').BASE_COUNT);
  });
});

describe('number games (useNumericQuizRuntime)', () => {
  function renderNumeric() {
    const generateChallenge = vi.fn((_level: number) => ({ answer: 1 }));
    const hook = renderHook(() =>
      useNumericQuizRuntime({
        gameType: 'math',
        generateChallenge,
        generateOptions: () => [1, 2, 3, 4],
        speakQuestion: async () => {},
        toChallengeItem: () => ({ name: '1', hebrew: '1', english: '1', emoji: '🍎', color: '#000' }),
        toOptionItem: (n: number) => ({ name: String(n), hebrew: String(n), english: String(n), emoji: '', color: '#000' }),
      }),
    );
    return { generateChallenge, ...hook };
  }

  async function startNumeric(result: ReturnType<typeof renderNumeric>['result']) {
    await act(async () => {
      const started = result.current.startGame();
      await vi.advanceTimersByTimeAsync(3000);
      await started;
    });
  }

  it('a second tap on the right answer during the celebration is not counted again', async () => {
    const { result, generateChallenge } = renderNumeric();
    await startNumeric(result);

    let first!: Promise<void>;
    act(() => { first = result.current.handleNumberClick(1); });
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(session().showCelebration).toBe(true);
    let second!: Promise<void>;
    act(() => { second = result.current.handleNumberClick(1); });
    await act(async () => { await vi.advanceTimersByTimeAsync(5000); await first; await second; });

    expect(progress().score).toBe(10);
    expect(progress().level).toBe(2);
    expect(generateChallenge).toHaveBeenCalledTimes(2); // the first question + one next question
    expect(result.current.currentAccuracy).toBe(100);
  });

  it('finishing ends the game, saves it once and keeps the best score', async () => {
    const { result, unmount } = renderNumeric();
    await startNumeric(result);
    let right!: Promise<void>;
    act(() => { right = result.current.handleNumberClick(1); });
    await act(async () => { await vi.advanceTimersByTimeAsync(5000); await right; });

    act(() => { result.current.resetGame(); });
    expect(progress().isGameActive).toBe(false);
    expect(useGameStore.getState().highScores.math).toBe(10);
    unmount();
    expect(saveRef.current).toHaveBeenCalledTimes(1);
  });

  it('counts its answers in the progress store (speed mode reads it)', async () => {
    const { result } = renderNumeric();
    await startNumeric(result);
    let wrong!: Promise<void>;
    act(() => { wrong = result.current.handleNumberClick(3); });
    await act(async () => { await vi.advanceTimersByTimeAsync(2000); await wrong; });
    expect(progress().attempts).toBe(1);
    expect(progress().correctAnswers).toBe(0);
  });
});

describe('math and counting follow the difficulty picker', () => {
  beforeEach(() => {
    useGameTypeStore.setState({ gameItems: [] });
  });

  async function firstRounds<T>(hook: () => { startGame: () => Promise<void> }, read: () => T, times: number): Promise<T[]> {
    const { result } = renderHook(hook);
    const seen: T[] = [];
    for (let i = 0; i < times; i++) {
      await act(async () => {
        const started = result.current.startGame();
        await vi.advanceTimersByTimeAsync(2000);
        await started;
      });
      seen.push(read());
    }
    return seen;
  }

  const mathAnswers = (difficulty: DifficultyLevel) => {
    useGameDifficulty.setState({ difficulty });
    return firstRounds(useMathGame, () => useMathChallengeStore.getState().challenge!.answer, 20);
  };

  it('math: easy stays within 3, hard goes past the medium range', async () => {
    expect(Math.max(...(await mathAnswers('easy')))).toBeLessThanOrEqual(3);
    expect(Math.max(...(await mathAnswers('hard')))).toBeGreaterThan(5);
  });

  it.each([
    ['easy', 3],
    ['medium', 4],
    ['hard', 6],
  ] as const)('counting on %s counts up to %i in the first round', async (difficulty, max) => {
    useGameDifficulty.setState({ difficulty });
    const options = await firstRounds(useCountingGame, () => session().options.map((o) => Number(o.name)), 10);
    const all = options.flat();
    expect(Math.max(...all)).toBeLessThanOrEqual(max);
    expect(options[0]).toHaveLength(Math.min(max, 4));
  });
});
