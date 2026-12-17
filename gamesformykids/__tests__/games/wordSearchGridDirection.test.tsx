// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import SearchGrid from '@/app/games/word-search/components/SearchGrid';
import { GRID_SIZE } from '@/app/games/word-search/wordSearchStore';

afterEach(cleanup);

describe('SearchGrid direction', () => {
  it('lays the grid out left-to-right inside the RTL page, matching cellFromPoint (column 0 = left edge)', () => {
    const grid = Array.from({ length: GRID_SIZE }, (_, r) =>
      Array.from({ length: GRID_SIZE }, (_, c) => (r === 0 && c === 0 ? 'א' : 'ק')),
    );
    const { container } = render(
      <div dir="rtl">
        <SearchGrid grid={grid} placed={[]} found={new Set()} onSelect={() => false} />
      </div>,
    );

    const firstCell = Array.from(container.querySelectorAll('div')).find((d) => d.textContent === 'א')!;
    // The nearest dir decides which side CSS grid starts on; under the page's rtl, column 0
    // would be drawn on the right while the hit-test counts from the left.
    expect(firstCell.closest('[dir]')!.getAttribute('dir')).toBe('ltr');
  });
});
