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

describe('challenge decoration', () => {
  it('never shows a letter or digit that could be one of the answer cards', () => {
    // The icon line is the same for every question: an "א" or "1️⃣2️⃣3️⃣" in it reads as the answer.
    for (const game of ['letters', 'numbers', 'number-words'] as const) {
      const icon = (GAME_UI_CONFIGS[game] as { challengeIcon?: string }).challengeIcon ?? '';
      expect(icon, game).not.toMatch(/[\u05D0-\u05EA0-9]/);
    }
  });
});
