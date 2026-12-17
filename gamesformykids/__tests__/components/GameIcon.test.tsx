// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { Star } from 'lucide-react';
import GameIcon from '@/components/game/GameIcon';
import { GAMES_REGISTRY } from '@/lib/registry/gamesRegistryData';
import { getGameNavigation } from '@/lib/utils/game/gameNavigation';

afterEach(cleanup);

describe('GameIcon', () => {
  it('draws the game emoji rather than the generic lucide icon', () => {
    const { container } = render(<GameIcon game={{ emoji: '🗓️', icon: Star }} />);
    expect(container.textContent).toBe('🗓️');
    expect(container.querySelector('svg')).toBeNull();
  });

  it('falls back to the lucide icon when a game has no emoji', () => {
    const { container } = render(<GameIcon game={{ emoji: '', icon: Star }} iconClassName="w-4" />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
});

describe('registry game icons', () => {
  it('gives every game a non-empty emoji', () => {
    const missing = GAMES_REGISTRY.filter((g) => !g.emoji.trim()).map((g) => g.id);
    expect(missing).toEqual([]);
  });

  it('never starts an emoji with a combining mark (renders as a stray dot)', () => {
    const broken = GAMES_REGISTRY.filter((g) => /^\p{M}/u.test(g.emoji)).map((g) => g.id);
    expect(broken).toEqual([]);
  });

  it('passes the emoji through to the previous/next game navigation', () => {
    const { previous, next } = getGameNavigation('snake');
    expect(previous?.emoji).toBeTruthy();
    expect(next?.emoji).toBeTruthy();
  });
});
