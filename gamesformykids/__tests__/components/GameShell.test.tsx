// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { GameShellProvider, GameShellFallback } from '@/components/game/GameShell';
import { getGameShellInfo } from '@/lib/utils/game/gameShellInfo';
import { SUPPORTED_GAMES } from '@/app/games/[gameType]/gamePageConstants';

describe('getGameShellInfo', () => {
  it('returns the registry emoji, title and description', () => {
    expect(getGameShellInfo('snake')).toEqual({
      emoji: '🐍',
      title: 'נחש',
      description: 'אסוף פירות וגדל — אל תפגע בקירות!',
    });
  });

  it('returns null for an unregistered game', () => {
    expect(getGameShellInfo('no-such-game')).toBeNull();
  });

  it('knows every routed game, so no game page falls back to the generic loader', () => {
    const missing = SUPPORTED_GAMES.filter((id) => getGameShellInfo(id) === null);
    expect(missing).toEqual([]);
  });
});

describe('GameShellFallback', () => {
  afterEach(cleanup);

  it("introduces the page's game while it loads", () => {
    render(
      <GameShellProvider info={{ emoji: '🐍', title: 'נחש', description: 'אסוף פירות' }}>
        <GameShellFallback />
      </GameShellProvider>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'נחש' })).toBeTruthy();
    expect(screen.getByText('אסוף פירות')).toBeTruthy();
    expect(screen.getByText('🐍').getAttribute('aria-hidden')).toBe('true');
  });

  it('falls back to the generic loading screen without game info', () => {
    render(<GameShellFallback />);
    expect(screen.getByRole('heading', { level: 2, name: 'טוען משחק מדהים...' })).toBeTruthy();
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull();
  });
});
