// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import DotToDotBoard from '@/app/games/dot-to-dot/components/DotToDotBoard';
import { getPictureById } from '@/app/games/dot-to-dot/data/pictures';

const butterfly = getPictureById('butterfly')!;
const star = getPictureById('star')!;

describe('dot-to-dot picture reveal', () => {
  afterEach(cleanup);

  it('keeps the butterfly illustration hidden behind the dots while playing', () => {
    for (const connected of [0, 1, butterfly.points.length - 1]) {
      const { container, unmount } = render(<DotToDotBoard picture={butterfly} connected={connected} onDotClick={vi.fn()} />);
      expect(container.querySelector('image'), `connected=${connected}`).toBeNull();
      unmount();
    }
  });

  it('reveals the illustration once every dot is connected', () => {
    const { getByTestId } = render(
      <DotToDotBoard picture={butterfly} connected={butterfly.points.length} onDotClick={vi.fn()} />,
    );
    expect(getByTestId('picture-reveal').getAttribute('href')).toBe(butterfly.imageSrc);
  });

  it('pictures without an illustration still reveal their emoji only at the end', () => {
    const playing = render(<DotToDotBoard picture={star} connected={star.points.length - 1} onDotClick={vi.fn()} />);
    expect(playing.queryByText(star.emoji)).toBeNull();
    playing.unmount();

    const done = render(<DotToDotBoard picture={star} connected={star.points.length} onDotClick={vi.fn()} />);
    expect(done.getByText(star.emoji)).toBeTruthy();
  });
});
