// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, renderHook } from '@testing-library/react';

vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResult: vi.fn(), saveGameResultRef: { current: vi.fn() } }),
}));

import { useFlappyBirdGame } from '@/app/games/flappy-bird/useFlappyBirdGame';
import { useFlappyBirdStore } from '@/app/games/flappy-bird/flappyBirdStore';
import { useDinoRunnerGame } from '@/app/games/dino-runner/useDinoRunnerGame';
import { useDinoRunnerStore } from '@/app/games/dino-runner/dinoRunnerStore';
import { useBrickBreakerGame } from '@/app/games/brick-breaker/useBrickBreakerGame';
import { useBrickBreakerStore } from '@/app/games/brick-breaker/brickBreakerStore';
import { usePongGame } from '@/app/games/pong/usePongGame';
import { usePongStore } from '@/app/games/pong/pongStore';
import { useMeteorDodgeGame } from '@/app/games/meteor-dodge/useMeteorDodgeGame';
import { useMeteorDodgeStore } from '@/app/games/meteor-dodge/meteorDodgeStore';
import { useStackGame } from '@/app/games/stack/useStackGame';
import { useStackStore } from '@/app/games/stack/stackStore';
import { useJumperGame } from '@/app/games/jumper/useJumperGame';
import { useJumperStore } from '@/app/games/jumper/jumperStore';

afterEach(cleanup);

/** What the test needs from each game's store; each store's own `phase` union is narrower. */
interface PhaseStore {
  getState(): { phase: string };
  setState(partial: { phase: string }): void;
}
const phaseStore = (store: unknown) => store as PhaseStore;

interface GameCase {
  name: string;
  useGame: () => unknown;
  store: PhaseStore;
  endPhase: string;
}

// Each hook's canvas state (`st`) starts at 'menu' on every mount, but its Zustand store lives on
// across client-side navigation. Leaving the page must put the store back on 'menu' too, or the
// next visit opens on the last game-over card (or a 'playing' screen with no start button).
const GAMES: GameCase[] = [
  { name: 'flappy-bird', useGame: useFlappyBirdGame, store: phaseStore(useFlappyBirdStore), endPhase: 'dead' },
  { name: 'dino-runner', useGame: useDinoRunnerGame, store: phaseStore(useDinoRunnerStore), endPhase: 'dead' },
  { name: 'brick-breaker', useGame: useBrickBreakerGame, store: phaseStore(useBrickBreakerStore), endPhase: 'dead' },
  { name: 'pong', useGame: usePongGame, store: phaseStore(usePongStore), endPhase: 'result' },
  { name: 'meteor-dodge', useGame: useMeteorDodgeGame, store: phaseStore(useMeteorDodgeStore), endPhase: 'dead' },
  { name: 'stack', useGame: useStackGame, store: phaseStore(useStackStore), endPhase: 'dead' },
  { name: 'jumper', useGame: useJumperGame, store: phaseStore(useJumperStore), endPhase: 'dead' },
];

describe('canvas games reset their store phase when the player leaves', () => {
  for (const { name, useGame, store, endPhase } of GAMES) {
    it(`${name}: leaving on the result screen opens the next visit on the menu`, () => {
      const { result, unmount } = renderHook(() => useGame());
      store.setState({ phase: endPhase });
      unmount();
      expect(store.getState().phase).toBe('menu');
      expect(result.current).toBeDefined();
    });

    it(`${name}: leaving mid-run opens the next visit on the menu`, () => {
      const { unmount } = renderHook(() => useGame());
      store.setState({ phase: 'playing' });
      unmount();
      expect(store.getState().phase).toBe('menu');
    });
  }
});
