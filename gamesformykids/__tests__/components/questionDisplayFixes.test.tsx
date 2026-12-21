// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup, screen } from '@testing-library/react';
import CelebrationBox from '@/components/shared/feedback/CelebrationBox';
import { MathChallengeBox } from '@/components/shared/feedback/NumberChallengeBoxes';
import { createPhotoCard } from '@/components/shared/cards/PhotoGameCard';
import { FlagsGameCard } from '@/components/shared/cards/GeographyCards';
import { QuizAnswerGrid } from '@/components/game/quiz/QuizAnswerGrid';
import { QuestionStrip } from '@/components/game/shared/QuestionHud';
import { useMathChallengeStore } from '@/lib/stores/mathChallengeStore';
import { natureAnimalsConfigs } from '@/lib/constants/ui/photoQuizConfigData/natureAnimals';
import { cultureWorldConfigs } from '@/lib/constants/ui/photoQuizConfigData/cultureWorld';
import type { BaseGameItem, MathChallenge } from '@/lib/types';
import type { ComponentTypes } from '@/lib/types';

afterEach(cleanup);

const noop = () => {};
const config = { itemLabel: 'בעל חיים ימי' } as unknown as ComponentTypes.ChallengeBoxProps['config'];
const item = (over: Partial<BaseGameItem>): BaseGameItem =>
  ({ name: 'x', hebrew: 'x', english: 'x', emoji: '❓', color: 'bg-blue-500', ...over }) as BaseGameItem;

describe('CelebrationBox', () => {
  it('names the item without gluing the label to it ("את הבעל חיים ימי")', () => {
    render(<CelebrationBox challenge={item({ name: 'dolphin', hebrew: 'דולפין' })} config={config} gameType="ocean-life" speakItemName={noop} />);
    expect(screen.getByText('נכון! דולפין')).toBeTruthy();
    expect(document.body.textContent).not.toContain('מצאת את ה');
  });

  it('shows the number answer in the number games, not the question', () => {
    render(<CelebrationBox challenge={item({ name: '4', hebrew: '3 + 1 = ?' })} config={config} gameType="math" speakItemName={noop} />);
    expect(screen.getByText('התשובה היא 4!')).toBeTruthy();
    expect(document.body.textContent).not.toContain('3 + 1 = ?');
  });
});

describe('MathChallengeBox', () => {
  const setExercise = (operator: MathChallenge['operator']) =>
    useMathChallengeStore.getState().setChallenge({
      operand1: 10, operand2: 4, operator, answer: 6, question: `10 ${operator} 4 = ?`, emoji: '🍎',
    } as MathChallenge);

  it('lays the exercise out left to right, so "10 − 4 = ?" is not read as "? = 4 − 10"', () => {
    setExercise('-');
    const { container } = render(<MathChallengeBox />);
    const row = container.querySelector('[dir="ltr"]')!;
    expect(row).toBeTruthy();
    expect(row.textContent!.indexOf('10')).toBeLessThan(row.textContent!.indexOf('= ?'));
  });

  it('crosses out the second group only for subtraction', () => {
    setExercise('-');
    const minus = render(<MathChallengeBox />);
    expect(minus.container.textContent).toContain('×');
    cleanup();
    setExercise('+');
    const plus = render(<MathChallengeBox />);
    expect(plus.container.textContent).not.toContain('×');
  });
});

describe('picture answer cards', () => {
  it('a photo card shows the picture without the name, which stays its accessible name', () => {
    const DogCard = createPhotoCard('dog-breeds');
    render(<DogCard item={item({ name: 'poodle', hebrew: 'פודל' })} onClick={noop} />);
    const button = screen.getByRole('button', { name: 'פודל' });
    expect(button.textContent).not.toContain('פודל');
  });

  it('a flag card shows the flag without the country name', () => {
    render(<FlagsGameCard item={item({ name: 'france', hebrew: 'צרפת' })} onClick={noop} />);
    const button = screen.getByRole('button', { name: 'צרפת' });
    expect(button.textContent).not.toContain('צרפת');
  });

  it('photo games ask what the child heard, not "which breed is this?" with no picture shown', () => {
    for (const cfg of [...Object.values(natureAnimalsConfigs), ...Object.values(cultureWorldConfigs)]) {
      expect(cfg?.challengeTitle).not.toMatch(/ זה\?$/);
    }
  });
});

describe('QuizAnswerGrid', () => {
  it('shows emoji-only choices large and word choices at the normal size', () => {
    render(<QuizAnswerGrid choices={['🔴🔵🔴', 'אדום']} correctValue="אדום" onSelect={noop} theme="blue" />);
    expect(screen.getByRole('button', { name: '🔴🔵🔴' }).className).toContain('text-3xl');
    expect(screen.getByRole('button', { name: 'אדום' }).className).toContain('text-base');
  });
});

describe('QuestionStrip', () => {
  it('keeps an exercise in a text question left to right', () => {
    const { container } = render(<QuestionStrip>כמה זה 10 - 4?</QuestionStrip>);
    expect([...container.querySelectorAll('span')].some((s) => s.textContent === '10 - 4')).toBe(true);
    expect(container.textContent).toBe('כמה זה 10 - 4?');
  });
});
