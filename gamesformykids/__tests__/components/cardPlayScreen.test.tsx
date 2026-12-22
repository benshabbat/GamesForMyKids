// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import ChallengeBox from '@/components/shared/feedback/ChallengeBox';
import GameMainContent from '@/components/shared/GameMainContent';
import SpeedBurstTimer from '@/components/game/shared/SpeedBurstTimer';
import { GAME_UI_CONFIGS } from '@/lib/constants/ui/gameConfigs';
import { ALL_LETTERS } from '@/lib/constants/gameData/basicData/letters';
import { ALL_ANIMALS } from '@/lib/constants/gameData/natureData/animals';
import { useAudioSettingsStore } from '@/lib/stores/audioSettingsStore';
import { useGameProgressStore } from '@/lib/stores/gameProgressStore';
import { useGameActionsStore } from '@/lib/stores/gameActionsStore';
import { useSpeedBurstStore } from '@/lib/stores/speedBurstStore';
import type { ComponentTypes } from '@/lib/types';

const { game } = vi.hoisted(() => ({ game: { current: {} as Record<string, unknown> } }));
vi.mock('@/hooks/shared/game-state/useUniversalGame', () => ({ useUniversalGame: () => game.current }));

afterEach(cleanup);

const configOf = (key: 'letters' | 'animals') => GAME_UI_CONFIGS[key] as ComponentTypes.ChallengeBoxProps['config'];

describe('challenge box', () => {
  const bet = ALL_LETTERS.find((l) => l.name === 'bet')!;

  it.each([false, true])('letters does not print the letter it asks for (nikud %s)', (showNikud) => {
    useAudioSettingsStore.setState({ showNikud });
    render(<ChallengeBox challenge={bet} config={configOf('letters')} gameType="letters" speakItemName={vi.fn()} />);
    expect(document.body.textContent).not.toContain('“ב”');
    expect(document.body.textContent).not.toContain(bet.hebrewNikud!);
  });

  it('a picture deck still shows the word the child heard', () => {
    useAudioSettingsStore.setState({ showNikud: false });
    const dog = ALL_ANIMALS.find((a) => a.name === 'dog')!;
    render(<ChallengeBox challenge={dog} config={configOf('animals')} gameType="animals" speakItemName={vi.fn()} />);
    expect(document.body.textContent).toContain('“כלב”');
  });
});

describe('card play screen', () => {
  const resetGame = vi.fn();
  beforeEach(() => {
    resetGame.mockClear();
    game.current = {
      isPlaying: true,
      showCelebration: false,
      options: [],
      currentChallenge: null,
      handleItemClick: vi.fn(),
      CardComponent: () => null,
      hints: ['🔊 הקשב שוב לשם'], // revealed after a wrong answer
      currentAccuracy: 50,
      setShowProgressModal: vi.fn(),
      resetGame,
    };
  });

  it('shows no empty hint panel after a wrong answer', () => {
    const { container } = render(<GameMainContent />);
    expect(container.querySelector('.bg-yellow-50\\/80')).toBeNull();
  });

  it('has a finish button that ends the game', () => {
    render(<GameMainContent />);
    fireEvent.click(screen.getByRole('button', { name: /סיום משחק/ }));
    expect(resetGame).toHaveBeenCalledTimes(1);
  });
});

describe('speed round result', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useSpeedBurstStore.setState({ enabled: true, runId: 0 });
    useGameProgressStore.getState().resetProgress();
  });
  afterEach(() => {
    vi.useRealTimers();
    localStorage.clear();
  });

  it('counts right answers, not points', () => {
    render(<SpeedBurstTimer gameType="animals" />);
    act(() => {
      const progress = useGameProgressStore.getState();
      for (let i = 0; i < 3; i++) {
        progress.recordAttempt(true, 0);
        progress.incrementScore(10);
      }
      progress.recordAttempt(false, 0);
      vi.advanceTimersByTime(60_000);
    });
    const result = screen.getByRole('heading', { name: 'הזמן נגמר!' }).parentElement!.textContent!;
    expect(result).toContain('ענית נכון על 3 מתוך 4 שאלות');
    expect(result).not.toContain('30');
  });

  it('"שחק שוב" starts the game over as well as the clock', () => {
    const startGame = vi.fn();
    useGameActionsStore.setState({ startGame });
    render(<SpeedBurstTimer gameType="animals" />);
    act(() => { vi.advanceTimersByTime(60_000); });
    fireEvent.click(screen.getByRole('button', { name: /שחק שוב/ }));
    expect(startGame).toHaveBeenCalledTimes(1);
  });

  it('the result can also end the game (it covers the finish button)', () => {
    const resetGame = vi.fn();
    useGameActionsStore.setState({ resetGame });
    render(<SpeedBurstTimer gameType="animals" />);
    act(() => { vi.advanceTimersByTime(60_000); });
    fireEvent.click(screen.getByRole('button', { name: /סיום משחק/ }));
    expect(resetGame).toHaveBeenCalledTimes(1);
  });
});
