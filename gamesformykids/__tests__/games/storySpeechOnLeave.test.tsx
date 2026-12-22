// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, renderHook } from '@testing-library/react';

const speech = vi.hoisted(() => ({ speakHebrew: vi.fn(async () => true), cancelSpeech: vi.fn() }));
vi.mock('@/lib/utils/speech/enhancedSpeechUtils', () => speech);

import StoryPage from '@/app/games/choose-adventure/components/StoryPage';
import StoryAgentScreen from '@/app/games/story-agent/components/StoryAgentScreen';
import { useJokesBrowser } from '@/app/games/jokes-browser/useJokesBrowser';
import { STORIES } from '@/lib/constants/stories/stories';

const noop = () => {};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

// Leaving the page any way but the in-game "menu" buttons (browser back, the site header) used to
// leave the story being read aloud over the next page.
describe('reading aloud stops when the child leaves the page', () => {
  it('choose-adventure: the story page', () => {
    const story = STORIES[0]!;
    const node = story.nodes.find(n => n.id === story.startId)!;
    const { unmount } = render(
      <StoryPage story={story} node={node} phase="story" onChoice={noop} onReadAgain={noop} onMenu={noop} />,
    );
    expect(speech.speakHebrew).toHaveBeenCalledWith(node.text, { interrupt: true });
    expect(speech.cancelSpeech).not.toHaveBeenCalled();

    unmount();
    expect(speech.cancelSpeech).toHaveBeenCalled();
  });

  it('choose-adventure: a page is read once, not again on a re-render', () => {
    const story = STORIES[0]!;
    const node = story.nodes.find(n => n.id === story.startId)!;
    const props = { story, node, onChoice: noop, onReadAgain: noop, onMenu: noop };
    const { rerender } = render(<StoryPage {...props} phase="story" />);
    rerender(<StoryPage {...props} phase="story" onChoice={() => {}} />);
    expect(speech.speakHebrew).toHaveBeenCalledTimes(1);
  });

  it('story-agent: the story screen', () => {
    const current = { storyText: 'הָיֹה הָיָה', choices: ['יָמִינָה'], imagePrompt: 'a cat', isEnding: false };
    const { unmount } = render(
      <StoryAgentScreen phase="story" current={current} pointsAwarded={null} error={null}
        imageUrl={null} imageLoading={false} onChoice={noop} onRetry={noop} onMenu={noop} />,
    );
    expect(speech.speakHebrew).toHaveBeenCalledWith(current.storyText, { interrupt: true });

    unmount();
    expect(speech.cancelSpeech).toHaveBeenCalled();
  });

  it('jokes-browser', () => {
    const { unmount } = renderHook(() => useJokesBrowser());
    expect(speech.cancelSpeech).not.toHaveBeenCalled();
    unmount();
    expect(speech.cancelSpeech).toHaveBeenCalled();
  });
});
