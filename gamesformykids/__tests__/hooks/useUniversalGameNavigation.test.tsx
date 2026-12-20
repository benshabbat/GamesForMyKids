// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, renderHook } from '@testing-library/react';

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock('next/navigation', () => ({
  usePathname: () => '/games/animals',
  useRouter: () => ({ push, back: vi.fn() }),
}));

import {
  useGameNavigationLinks,
  useUniversalGameNavigation,
} from '@/components/game/universal/navigation/useUniversalGameNavigation';
import { useKeyboardControls } from '@/hooks/shared/game-controls/useKeyboardControls';

function pressEscape(target: EventTarget = document.body) {
  act(() => {
    target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
  });
  act(() => {
    vi.runAllTimers();
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  push.mockClear();
});

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
  delete document.body.dataset.gameNav;
});

describe('useUniversalGameNavigation — Escape', () => {
  it('goes home on Escape', () => {
    renderHook(() => useUniversalGameNavigation());
    pressEscape();
    expect(push).toHaveBeenCalledWith('/');
  });

  it('stands down when a game added after it claims Escape with preventDefault (Tetris pause)', () => {
    const pause = vi.fn();
    // The nav mounts first, as in app/games/layout.tsx; the game's listener is added after it.
    renderHook(() => {
      useUniversalGameNavigation();
      useKeyboardControls({ Escape: pause });
    });
    pressEscape();
    expect(pause).toHaveBeenCalledTimes(1);
    expect(push).not.toHaveBeenCalled();
  });

  it('ignores Escape typed in an input', () => {
    renderHook(() => useUniversalGameNavigation());
    const input = document.createElement('input');
    document.body.appendChild(input);
    pressEscape(input);
    expect(push).not.toHaveBeenCalled();
  });

  it('ignores Escape while a modal dialog is open', () => {
    renderHook(() => useUniversalGameNavigation());
    const dialog = document.createElement('div');
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    document.body.appendChild(dialog);
    pressEscape();
    expect(push).not.toHaveBeenCalled();
  });

  it('has no Escape shortcut when the home button is hidden', () => {
    renderHook(() => useUniversalGameNavigation({ showHomeButton: false }));
    pressEscape();
    expect(push).not.toHaveBeenCalled();
  });
});

describe('data-game-nav ownership', () => {
  function Nav() {
    useUniversalGameNavigation();
    return null;
  }
  function WinScreen() {
    const { navigation } = useGameNavigationLinks();
    return <span>{navigation.next?.title}</span>;
  }

  it('survives a win screen that reads the nav links mounting and unmounting', () => {
    const { rerender } = render(<><Nav /><WinScreen /></>);
    expect(document.body.dataset.gameNav).toBe('');

    rerender(<Nav />);
    expect(document.body.dataset.gameNav).toBe('');
  });

  it('is cleared when the nav itself unmounts', () => {
    const { unmount } = render(<Nav />);
    unmount();
    expect(document.body.dataset.gameNav).toBeUndefined();
  });

  it('useGameNavigationLinks resolves the current game and its neighbours', () => {
    const { result } = renderHook(() => useGameNavigationLinks());
    expect(result.current.gameId).toBe('animals');
    expect(result.current.currentGame).toBeTruthy();
    expect(result.current.navigation.next ?? result.current.navigation.previous).toBeTruthy();
  });
});
