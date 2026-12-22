// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/react';
import ChallengeBox from '@/components/shared/feedback/ChallengeBox';
import { GAME_UI_CONFIGS } from '@/lib/constants/ui/gameConfigs';
import type { BaseGameItem, ComponentTypes } from '@/lib/types';

afterEach(cleanup);

const rain = { name: 'rain', hebrew: 'גשם', english: 'Rain', emoji: '🌧️', color: 'bg-blue-500' } as BaseGameItem;
const configOf = (game: 'nature-sounds' | 'sound-imitation') =>
  GAME_UI_CONFIGS[game] as ComponentTypes.ChallengeBoxProps['config'];

describe('sound challenge', () => {
  it.each(['nature-sounds', 'sound-imitation'] as const)('%s does not write the answer under the sound', (game) => {
    render(<ChallengeBox challenge={rain} config={configOf(game)} gameType={game} speakItemName={vi.fn()} />);
    expect(document.body.textContent).not.toContain('גשם');
    expect(document.body.textContent).not.toContain('🌧️');
  });

  it('plays the sound again from the replay button', () => {
    const speak = vi.fn();
    render(<ChallengeBox challenge={rain} config={configOf('nature-sounds')} gameType="nature-sounds" speakItemName={speak} />);
    fireEvent.click(screen.getByRole('button', { name: 'שמע שוב' }));
    expect(speak).toHaveBeenCalledWith('rain');
  });
});
