import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSheshBeshStore } from '@/app/games/shesh-besh/sheshBeshGameStore';
import { NO_MOVE_PAUSE_MS } from '@/app/games/shesh-besh/sheshBeshAnimation';

beforeEach(() => {
  vi.useFakeTimers();
  useSheshBeshStore.getState().startGame();
});
afterEach(() => { vi.useRealTimers(); });

describe('child has no legal move', () => {
  function blockEntry() {
    const points = useSheshBeshStore.getState().points.map(p => ({ ...p }));
    // Every entry point (19-24) is held by two computer checkers, and the child is stuck on the bar
    for (let i = 19; i <= 24; i++) { points[i] = { player: 0, computer: 2 }; }
    useSheshBeshStore.setState({ points, barPlayer: 1 });
  }

  it('keeps the dice and message on screen before the computer starts', () => {
    blockEntry();
    useSheshBeshStore.getState().rollDice();

    let s = useSheshBeshStore.getState();
    expect(s.rolledDice).toHaveLength(2);
    expect(s.currentTurn).toBe('computer');
    expect(s.message).toContain('אין מהלכים');

    vi.advanceTimersByTime(NO_MOVE_PAUSE_MS - 1);
    s = useSheshBeshStore.getState();
    expect(s.phase).toBe('rolling');
    expect(s.rolledDice).toHaveLength(2);
    expect(s.message).toContain('אין מהלכים');
  });

  it('then lets the computer roll', () => {
    blockEntry();
    useSheshBeshStore.getState().rollDice();
    vi.advanceTimersByTime(NO_MOVE_PAUSE_MS + 700);
    expect(useSheshBeshStore.getState().phase).toBe('computer');
  });

  it('ignores a second tap on roll while the computer is about to play', () => {
    blockEntry();
    useSheshBeshStore.getState().rollDice();
    const before = useSheshBeshStore.getState().rolledDice;
    useSheshBeshStore.getState().rollDice();
    expect(useSheshBeshStore.getState().rolledDice).toBe(before);
  });
});
