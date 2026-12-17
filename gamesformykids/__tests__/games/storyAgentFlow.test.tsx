// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useStoryAgent } from '@/app/games/story-agent/useStoryAgent';

const page = (over: Record<string, unknown> = {}) => ({
  success: true,
  agentResponse: { storyText: 'הָיֹה הָיָה', choices: ['יָמִינָה', 'שְׂמֹאלָה'], imagePrompt: 'a cat', isEnding: false, ...over },
});

/** fetch mock: story requests wait for `release`, image requests fail quietly. */
function mockFetch(storyBody: unknown) {
  let release: () => void = () => {};
  const gate = new Promise<void>((r) => { release = r; });
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    if (url.includes('/image')) return { json: async () => ({ success: false }) };
    await gate;
    return { json: async () => storyBody };
  }));
  return () => release();
}

describe('story-agent client flow', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('a reply that arrives after the child went back to the menu is ignored', async () => {
    const release = mockFetch(page());
    const { result } = renderHook(() => useStoryAgent());

    act(() => { result.current.startStory(); });
    expect(result.current.phase).toBe('loading');
    act(() => { result.current.returnToMenu(); });

    await act(async () => { release(); await Promise.resolve(); await new Promise((r) => setTimeout(r, 0)); });
    expect(result.current.phase).toBe('menu');
    expect(result.current.current).toBeNull();
  });

  it('a story page without any choices ends the story instead of leaving no buttons', async () => {
    const release = mockFetch(page({ choices: [] }));
    const { result } = renderHook(() => useStoryAgent());

    act(() => { result.current.startStory(); });
    await act(async () => { release(); await new Promise((r) => setTimeout(r, 0)); });
    expect(result.current.phase).toBe('ending');
  });

  it('a normal page shows the story with its choices', async () => {
    const release = mockFetch(page());
    const { result } = renderHook(() => useStoryAgent());

    act(() => { result.current.startStory(); });
    await act(async () => { release(); await new Promise((r) => setTimeout(r, 0)); });
    expect(result.current.phase).toBe('story');
    expect(result.current.current?.choices).toHaveLength(2);
  });
});
