// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import IsraelSVG from '@/app/games/israel-map/components/IsraelSVG';
import { LOCATIONS } from '@/app/games/israel-map/data/locations';

const target = LOCATIONS[0]!;

function renderMap(lastResult: 'correct' | 'wrong' | null) {
  return render(
    <IsraelSVG current={target} foundIds={[]} allLocations={LOCATIONS} onTap={vi.fn()} lastResult={lastResult} />,
  );
}

describe('israel-map target marker', () => {
  afterEach(cleanup);

  it('draws nothing at the answer while the child is still looking for it', () => {
    const { container, queryByTestId } = renderMap(null);
    expect(queryByTestId('target-marker')).toBeNull();
    expect(container.querySelector('.animate-pulse')).toBeNull();
    const markedAtTarget = [...container.querySelectorAll('circle')].filter(
      (c) => c.getAttribute('cx') === String(target.x) && c.getAttribute('cy') === String(target.y),
    );
    expect(markedAtTarget).toHaveLength(0);
  });

  it.each(['correct', 'wrong'] as const)('shows the location as feedback once the child answered (%s)', (result) => {
    const { getByTestId } = renderMap(result);
    const marker = getByTestId('target-marker');
    const [, dot] = marker.querySelectorAll('circle');
    expect(dot?.getAttribute('cx')).toBe(String(target.x));
    expect(dot?.getAttribute('cy')).toBe(String(target.y));
  });
});
