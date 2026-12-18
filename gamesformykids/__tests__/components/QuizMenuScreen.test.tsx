// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup, screen } from '@testing-library/react';
import { QuizMenuScreen } from '@/components/game/quiz/QuizMenuScreen';

afterEach(cleanup);

const startButton = () => screen.getByRole('button');

describe('QuizMenuScreen start button', () => {
  it('shows a label that opens with its own emoji as written', () => {
    render(<QuizMenuScreen emoji="🔊" title="פוניקה" description="" theme="violet" buttonLabel="🔊 בואו נתחיל!" onStart={() => {}} />);
    expect(startButton().textContent?.trim()).toBe('🔊 בואו נתחיל!');
  });

  it('keeps a different emoji from the label instead of adding the game emoji', () => {
    render(<QuizMenuScreen emoji="🦋" title="מחזור חיים" description="" theme="green" buttonLabel="🌱 בואו נסדר!" onStart={() => {}} />);
    expect(startButton().textContent?.trim()).toBe('🌱 בואו נסדר!');
  });

  it('puts the game emoji before a plain label', () => {
    render(<QuizMenuScreen emoji="🔤" title="ניקוד חי" description="" theme="violet" buttonLabel="בואו נתחיל!" onStart={() => {}} />);
    expect(startButton().textContent?.trim()).toBe('🔤 בואו נתחיל!');
  });
});
