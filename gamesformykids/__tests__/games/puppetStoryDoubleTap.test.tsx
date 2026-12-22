// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import PuppetClient from '@/app/games/puppet-story/PuppetClient';
import { usePuppetStore } from '@/app/games/puppet-story/puppetStore';
import { CHARACTERS, SETTINGS, STORY_TEMPLATES, resolveText } from '@/app/games/puppet-story/data/storyTemplates';

vi.mock('next/navigation', () => ({ useRouter: () => ({ back: vi.fn(), push: vi.fn() }), useParams: () => ({}) }));

const template = STORY_TEMPLATES[0]!;
const [char1, char2] = [CHARACTERS[0]!, CHARACTERS[1]!];
const setting = SETTINGS[0]!;

/** The button showing option `i` of question `qIdx`. */
function optionButton(qIdx: number, i: number) {
  const text = resolveText(template.questions[qIdx]!.options[i]!, char1, char2, setting);
  return screen.getByRole('button', { name: text });
}

let now = 1_000_000;

beforeEach(() => {
  vi.spyOn(Date, 'now').mockImplementation(() => now);
  usePuppetStore.setState({
    phase: 'quiz', pickStep: 2, char1, char2, setting, template,
    panelIndex: 0, questionIndex: 0, correctAnswers: 0, lastAnswer: null,
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('puppet-story quiz double tap', () => {
  it('the second half of a double tap does not answer the next question', () => {
    render(<PuppetClient />);
    fireEvent.click(optionButton(0, 0));
    expect(usePuppetStore.getState().questionIndex).toBe(1);

    now += 120; // a double tap: the next question's buttons are already under the finger
    fireEvent.click(optionButton(1, 0));
    expect(usePuppetStore.getState().questionIndex).toBe(1);
  });

  it('a deliberate tap a moment later answers the next question', () => {
    render(<PuppetClient />);
    fireEvent.click(optionButton(0, 0));
    now += 600;
    fireEvent.click(optionButton(1, 0));
    expect(usePuppetStore.getState().questionIndex).toBe(2);
  });

  it('a double tap on the last answer does not skip the result with "סיפור חדש"', () => {
    const last = template.questions.length - 1;
    // The result card's celebration asks for the reduced-motion preference.
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {},
    }));
    usePuppetStore.setState({ questionIndex: last });
    render(<PuppetClient />);
    fireEvent.click(optionButton(last, 0));
    expect(usePuppetStore.getState().phase).toBe('result');

    now += 120;
    fireEvent.click(screen.getByRole('button', { name: /סיפור חדש/ }));
    expect(usePuppetStore.getState().phase).toBe('result');

    now += 600;
    fireEvent.click(screen.getByRole('button', { name: /סיפור חדש/ }));
    expect(usePuppetStore.getState().phase).not.toBe('result');
  });
});
