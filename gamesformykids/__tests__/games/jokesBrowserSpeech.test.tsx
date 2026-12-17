// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useJokesBrowser } from '@/app/games/jokes-browser/useJokesBrowser';

const speech = vi.hoisted(() => ({ speakHebrew: vi.fn(async () => true), cancelSpeech: vi.fn() }));
vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => speech);

describe('jokes-browser speech', () => {
  afterEach(() => vi.clearAllMocks());

  it('interrupts the setup when reading the punchline (speakHebrew drops text while speaking)', () => {
    const { result } = renderHook(() => useJokesBrowser());
    act(() => result.current.selectCategory('animals'));
    speech.speakHebrew.mockClear();

    act(() => result.current.revealPunchline());
    expect(speech.speakHebrew).toHaveBeenCalledTimes(1);
    expect(speech.speakHebrew).toHaveBeenCalledWith(result.current.current!.punchline, { interrupt: true });
  });
});
