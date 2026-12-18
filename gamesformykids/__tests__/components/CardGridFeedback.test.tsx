// @vitest-environment jsdom
import { describe, it, expect, afterEach, beforeEach } from 'vitest';
import { render, cleanup, fireEvent, screen } from '@testing-library/react';
import { GameCardGrid } from '@/components/shared/cards/GameCardGrid';
import StartScreenItemCard from '@/components/shared/cards/StartScreenItemCard';
import { useAudioSettingsStore } from '@/lib/stores/audioSettingsStore';
import type { BaseGameItem } from '@/lib/types/core/base';

afterEach(cleanup);

const item = (name: string, hebrew: string, hebrewNikud?: string): BaseGameItem =>
  ({ name, hebrew, english: name, emoji: '🐶', color: 'bg-blue-500', ...(hebrewNikud ? { hebrewNikud } : {}) });

const dog = item('dog', 'כלב');
const cat = item('cat', 'חתול');

function renderGrid() {
  render(
    <GameCardGrid
      items={[dog, cat]}
      currentChallenge={dog}
      renderCustomCard={(it) => <button type="button" onClick={() => {}}>{it.hebrew}</button>}
    />,
  );
  const wrapperOf = (label: string) => screen.getByText(label).parentElement!;
  return { wrapperOf };
}

describe('card grid wrong-pick feedback', () => {
  it('shakes the card that was picked wrongly', () => {
    const { wrapperOf } = renderGrid();
    fireEvent.click(screen.getByText('חתול'));
    expect(wrapperOf('חתול').className).toContain('animate-shake');
    expect(wrapperOf('כלב').className).not.toContain('animate-shake');
  });

  it('does not shake the right answer', () => {
    const { wrapperOf } = renderGrid();
    fireEvent.click(screen.getByText('כלב'));
    expect(wrapperOf('כלב').className).not.toContain('animate-shake');
  });
});

describe('start screen item card', () => {
  beforeEach(() => useAudioSettingsStore.setState({ showNikud: false }));

  it('shows the plain name with nikud off', () => {
    render(<StartScreenItemCard item={item('dog', 'כלב', 'כֶּלֶב')} onClick={() => {}} showSoundIcon={false} />);
    expect(screen.getByRole('button').textContent).toContain('כלב');
  });

  it('shows the name with nikud when the nikud setting is on', () => {
    useAudioSettingsStore.setState({ showNikud: true });
    render(<StartScreenItemCard item={item('dog', 'כלב', 'כֶּלֶב')} onClick={() => {}} showSoundIcon={false} />);
    expect(screen.getByRole('button').textContent).toContain('כֶּלֶב');
    expect(screen.getByRole('button').getAttribute('aria-label')).toBe('כֶּלֶב');
  });
});
