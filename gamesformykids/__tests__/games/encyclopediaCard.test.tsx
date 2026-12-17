// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import EncyclopediaCard from '@/app/games/kids-encyclopedia/components/EncyclopediaCard';
import { useEncyclopediaStore } from '@/app/games/kids-encyclopedia/encyclopediaStore';

const speech = vi.hoisted(() => ({ speakHebrew: vi.fn(async () => true), cancelSpeech: vi.fn() }));
vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => speech);

describe('kids-encyclopedia card', () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it('shows a whole emoji next to every fact (no broken half-characters)', () => {
    useEncyclopediaStore.setState({ viewMode: 'card', selectedCategory: 'animals', selectedEntryId: 'lion' });
    const { container } = render(<EncyclopediaCard />);
    const icons = [...container.querySelectorAll('li > span:first-child')].map((s) => s.textContent);
    expect(icons).toEqual(['🌟', '✨', '⭐']);
    for (const icon of icons) expect(icon).not.toMatch(/[\uD800-\uDFFF](?![\uDC00-\uDFFF])/u);
  });

  it('stops reading the card aloud when the child goes back', () => {
    useEncyclopediaStore.setState({ viewMode: 'card', selectedCategory: 'animals', selectedEntryId: 'lion' });
    render(<EncyclopediaCard />);
    expect(speech.speakHebrew).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: /חזרה/ }));
    expect(speech.cancelSpeech).toHaveBeenCalled();
  });
});
