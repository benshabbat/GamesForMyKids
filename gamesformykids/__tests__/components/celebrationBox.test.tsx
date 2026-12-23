// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import CelebrationBox from '@/components/shared/feedback/CelebrationBox';
import { useGameProgressStore } from '@/lib/stores/gameProgressStore';
import { GAME_UI_CONFIGS } from '@/lib/constants/ui/gameConfigs';
import type { BaseGameItem, ComponentTypes } from '@/lib/types';

afterEach(() => { cleanup(); useGameProgressStore.getState().resetProgress(); });

const dog = { name: 'dog', hebrew: 'כלב', english: 'Dog', emoji: '🐶', color: 'bg-blue-500' } as BaseGameItem;

function textAfter(streak: number, gameType: 'animals' | 'math') {
  useGameProgressStore.setState({ streakCount: streak });
  render(<CelebrationBox challenge={dog} config={GAME_UI_CONFIGS[gameType] as ComponentTypes.ChallengeBoxProps['config']} gameType={gameType} speakItemName={() => {}} />);
  return document.body.textContent ?? '';
}

describe('points on the celebration card', () => {
  it.each([[1, '+10'], [4, '+10'], [5, '+15'], [10, '+20'], [20, '+30']])('a streak of %i shows %s', (streak, points) => {
    expect(textAfter(streak, 'animals')).toContain(points);
  });

  it('the number games give no streak bonus, so none is shown', () => {
    expect(textAfter(5, 'math')).toContain('+10');
  });
});
