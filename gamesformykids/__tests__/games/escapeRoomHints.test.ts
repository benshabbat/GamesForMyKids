import { beforeEach, describe, expect, it } from 'vitest';
import { useEscapeRoomStore } from '@/app/games/escape-room/escapeRoomStore';
import { ROOMS } from '@/app/games/escape-room/components/puzzleData';

const store = useEscapeRoomStore;
const room = ROOMS[0]!;
const puzzles = room.hotspots.filter(h => h.puzzle !== null);

function open(i: number) {
  store.getState().clickHotspot(puzzles[i]!.id);
}
function solveOpen() {
  store.getState().submitAnswer(store.getState().activePuzzle!.puzzle.answer);
  store.getState().dismissOverlay();
}

beforeEach(() => store.getState().startGame(room.id));

describe('escape-room hints', () => {
  it('each hint on a puzzle rules out a different wrong answer', () => {
    open(0);
    const hints = [store.getState().applyHint(), store.getState().applyHint(), store.getState().applyHint()];
    expect(hints.every(Boolean)).toBe(true);
    expect(new Set(hints).size).toBe(3);
  });

  it('a hint costs points only on the puzzle it was used on', () => {
    open(0);
    store.getState().applyHint();
    solveOpen();
    expect(store.getState().score).toBe(95);

    open(1);
    solveOpen(); // no hint here: full 100 (it used to be charged for the first puzzle's hint again)
    expect(store.getState().score).toBe(195);
  });
});
