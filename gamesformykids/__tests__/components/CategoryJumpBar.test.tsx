// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import CategoryJumpBar from '@/components/marketing/CategoryJumpBar';
import { GAME_CATEGORIES } from '@/lib/constants/gameCategories';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('CategoryJumpBar', () => {
  it('pins to the very top (the home header is not sticky)', () => {
    const { container } = render(<CategoryJumpBar />);
    const bar = container.firstElementChild as HTMLElement;
    expect(bar.className).toContain('sticky');
    expect(bar.className).toContain('top-0');
    expect(bar.className).not.toContain('top-16');
  });

  it('brings the games grid up first, then scrolls to the section once it mounts', async () => {
    const scrollIntoView = vi.fn();
    const onJump = vi.fn(() => {
      // Mimics the home page: switching to the games tab mounts the grid a moment later.
      setTimeout(() => {
        const section = document.createElement('div');
        section.id = 'category-basic';
        section.scrollIntoView = scrollIntoView;
        document.body.appendChild(section);
      }, 30);
    });
    render(<CategoryJumpBar onJump={onJump} />);

    fireEvent.click(screen.getByRole('button', { name: GAME_CATEGORIES.basic!.title }));

    expect(onJump).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(scrollIntoView).toHaveBeenCalledTimes(1));
  });
});
