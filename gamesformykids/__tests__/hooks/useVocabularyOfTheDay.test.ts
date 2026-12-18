// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import type { BaseGameItem } from '@/lib/types/core/base';

const speakMock = vi.hoisted(() => vi.fn(async () => true));
vi.mock('@/lib/utils/speech/speaker', () => ({ speak: speakMock }));

import { pickWordOfTheDay, useVocabularyOfTheDay } from '@/hooks/shared/marketing/useVocabularyOfTheDay';

const item = (name: string, hebrew: string, emoji: string): BaseGameItem =>
  ({ name, hebrew, english: name, emoji, color: 'bg-blue-500' }) as BaseGameItem;

describe('pickWordOfTheDay', () => {
  it('never picks a phonics item, whose picture is not its Hebrew text', () => {
    const picked = pickWordOfTheDay({
      phonics: [item('phonics-alef', 'א', '🦁')],
      animals: [item('dog', 'כלב', '🐶')],
    });
    expect(picked?.name).toBe('dog');
  });

  it('returns null when there is nothing to pick', () => {
    expect(pickWordOfTheDay({ phonics: [item('phonics-alef', 'א', '🦁')] })).toBeNull();
  });
});

describe('useVocabularyOfTheDay', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => speakMock.mockClear());

  it('shows a word from the card decks on the first visit of the day', async () => {
    const { result } = renderHook(() => useVocabularyOfTheDay());
    await waitFor(() => expect(result.current.visible).toBe(true));
    expect(result.current.word?.hebrew).toBeTruthy();
    expect(result.current.word?.name.startsWith('phonics-')).toBe(false);
  });

  it('stays hidden on a second visit the same day', async () => {
    const first = renderHook(() => useVocabularyOfTheDay());
    await waitFor(() => expect(first.result.current.visible).toBe(true));
    first.unmount();

    const second = renderHook(() => useVocabularyOfTheDay());
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(second.result.current.word).toBeNull();
  });
});
