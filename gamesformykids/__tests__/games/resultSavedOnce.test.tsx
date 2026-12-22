// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, renderHook } from '@testing-library/react';

// These games showed a score on their result screen but never saved it (no progress, no
// achievements). Each must save once per finished game, with the score the card shows.
const { saveMock } = vi.hoisted(() => ({ saveMock: vi.fn() }));
vi.mock('@/hooks/shared/progress/useGameCompletion', () => ({
  useGameCompletion: () => ({ saveGameResultRef: { current: saveMock } }),
}));
vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => ({ speakHebrew: vi.fn(async () => true), cancelSpeech: vi.fn() }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn(), back: vi.fn() }), usePathname: () => '/games/kids-songs' }));
vi.mock('@/components/game/shared/GameResultCard', () => ({ default: () => <div data-testid="result-card" /> }));

import { useEscapeRoom } from '@/app/games/escape-room/useEscapeRoom';
import { useEscapeRoomStore } from '@/app/games/escape-room/escapeRoomStore';
import { ROOMS } from '@/app/games/escape-room/components/puzzleData';
import { useFindInScene } from '@/app/games/find-in-scene/useFindInScene';
import { useFindInSceneStore } from '@/app/games/find-in-scene/findInSceneStore';
import { SCENES } from '@/app/games/find-in-scene/components/sceneData';
import { useIsraelMap } from '@/app/games/israel-map/useIsraelMap';
import { useMapStore } from '@/app/games/israel-map/mapStore';
import KidsSongsClient from '@/app/games/kids-songs/KidsSongsClient';
import { useKidsSongsStore } from '@/app/games/kids-songs/kidsSongsStore';
import { SONGS } from '@/app/games/kids-songs/data/songs';

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }));
  saveMock.mockClear();
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe('result is saved once, with the score shown', () => {
  it('escape-room: escaping the room', () => {
    const store = useEscapeRoomStore;
    renderHook(() => useEscapeRoom());
    const room = ROOMS[0]!;
    act(() => store.getState().startGame(room.id));
    for (const h of room.hotspots.filter(h => h.puzzle !== null)) {
      act(() => {
        store.getState().clickHotspot(h.id);
        store.getState().submitAnswer(h.puzzle!.answer);
        store.getState().dismissOverlay();
      });
    }
    expect(store.getState().phase).toBe('result');
    expect(saveMock).toHaveBeenCalledTimes(1);
    expect(saveMock).toHaveBeenCalledWith(expect.objectContaining({ score: store.getState().score }));
    act(() => store.getState().resetGame());
  });

  it('find-in-scene: a round ends', () => {
    const store = useFindInSceneStore;
    renderHook(() => useFindInScene());
    act(() => store.getState().startRound(SCENES[0]!.id));
    act(() => store.setState({ phase: 'result', score: 30 }));
    expect(saveMock).toHaveBeenCalledTimes(1);
    expect(saveMock).toHaveBeenCalledWith(expect.objectContaining({ score: 30 }));
    act(() => store.getState().resetGame());
  });

  it('israel-map: the journey ends', () => {
    const store = useMapStore;
    renderHook(() => useIsraelMap());
    act(() => store.getState().startGame(2));
    act(() => store.setState({ phase: 'result', score: 4 }));
    expect(saveMock).toHaveBeenCalledTimes(1);
    expect(saveMock).toHaveBeenCalledWith(expect.objectContaining({ score: 4, level: 2 }));
    act(() => store.getState().resetGame());
  });

  it('kids-songs: song, then quiz, then result', () => {
    const store = useKidsSongsStore;
    render(<KidsSongsClient />);
    act(() => store.getState().selectSong(SONGS[0]!));
    act(() => store.getState().startQuiz());
    expect(saveMock).not.toHaveBeenCalled();
    act(() => store.setState({ phase: 'result', score: 2 }));
    expect(saveMock).toHaveBeenCalledTimes(1);
    expect(saveMock).toHaveBeenCalledWith(expect.objectContaining({ score: 2 }));
    act(() => store.getState().resetGame());
  });
});
