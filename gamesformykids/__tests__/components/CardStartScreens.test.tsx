// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/react';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn(), back: vi.fn() }) }));

const startGame = vi.fn();
const speakItemName = vi.fn();
vi.mock('@/hooks/shared/game-state/useUniversalGame', () => ({
  useUniversalGame: () => ({
    gameType: 'animals',
    startGame,
    speakItemName,
    lastMistakeItems: [],
    startMistakeReview: vi.fn(),
    items: [
      { name: 'dog', hebrew: 'כלב', english: 'Dog', emoji: '🐶', sound: [] },
      { name: 'cat', hebrew: 'חתול', english: 'Cat', emoji: '🐱', sound: [] },
    ],
    config: {
      title: '🐶 משחק חיות 🐱',
      subTitle: 'למד חיות דרך שמיעה!',
      itemsTitle: 'כל החיות שנלמד:',
      itemsDescription: 'לחץ על חיה כדי לשמוע את השם שלה!',
      steps: [
        { icon: '👂', title: '1. תשמע', description: 'איזו חיה אני אומר' },
        { icon: '👆', title: '2. תלחץ', description: 'על החיה הנכונה' },
      ],
      colors: { background: 'linear-gradient(135deg, #d4f1d4 0%, #10b981 100%)', button: { from: 'green', to: 'emerald' } },
      grid: { className: '' },
    },
  }),
}));

import AutoStartScreen from '@/components/shared/screens/AutoStartScreen';
import GenericStartScreen from '@/components/shared/screens/GenericStartScreen';
import { splitTitleEmoji } from '@/components/shared/screens/titleEmoji';
import { getStartScreenTheme } from '@/components/shared/screens/startScreenTheme';
import { ArcadeMenuPanel, ArcadeResultPanel, type ArcadeTheme } from '@/components/game/shared/ArcadeResultPanel';

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe('splitTitleEmoji', () => {
  it.each([
    ['🐶 משחק חיות 🐱', '🐶', 'משחק חיות'],
    ['👨‍👩‍👧‍👦 משחק בני המשפחה 👨‍👩‍👧‍👦', '👨‍👩‍👧‍👦', 'משחק בני המשפחה'],
    ['🔴🔺 משחק צורות צבעוניות 🟡🟦', '🔴🔺', 'משחק צורות צבעוניות'],
    ['🇮🇱 ישראל שלי', '🇮🇱', 'ישראל שלי'],
    ['♻️ משחק מיחזור ♻️', '♻️', 'משחק מיחזור'],
    ['משחק בלי סמל 🎯', '🎯', 'משחק בלי סמל'],
  ])('%s', (title, emoji, text) => {
    expect(splitTitleEmoji(title)).toEqual({ emoji, text });
  });

  it('keeps a title with no emoji and uses the fallback', () => {
    expect(splitTitleEmoji('½ שברים פשוטים')).toEqual({ emoji: '🎮', text: '½ שברים פשוטים' });
  });
});

describe('getStartScreenTheme', () => {
  it('derives the pastel page, button and accent from the button hues', () => {
    expect(getStartScreenTheme('green', 'emerald')).toEqual({
      gradientClass: 'from-green-100 to-emerald-200',
      buttonClass: 'from-green-600 to-emerald-700',
      accentClass: 'text-green-700 dark:text-green-300',
      cellClass: 'bg-green-50',
    });
  });

  it('accepts ready-made classes and starts yellow from amber for a readable white label', () => {
    expect(getStartScreenTheme('from-yellow-400', 'to-orange-500').buttonClass).toBe('from-amber-600 to-orange-700');
  });

  it('falls back to indigo → purple for unknown hues', () => {
    expect(getStartScreenTheme(undefined, 'nope').gradientClass).toBe('from-indigo-100 to-purple-200');
  });
});

describe('card game start screen (AutoStartScreen)', () => {
  it('shows the card: emoji, title without its emoji frame, description and how to play', () => {
    render(<AutoStartScreen />);
    const title = screen.getByRole('heading', { level: 1, name: 'משחק חיות' });
    expect(title.previousElementSibling?.textContent).toBe('🐶');
    expect(screen.getByText('למד חיות דרך שמיעה!')).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'איך משחקים?' })).toBeTruthy();
    expect(screen.getByText('תשמע איזו חיה אני אומר')).toBeTruthy();
    expect(screen.getByText('תלחץ על החיה הנכונה')).toBeTruthy();
  });

  it('keeps the difficulty picker, audio check, pills and home link inside the card', () => {
    render(<AutoStartScreen />);
    for (const level of ['קל', 'בינוני', 'קשה']) {
      expect(screen.getByRole('button', { name: level })).toBeTruthy();
    }
    expect(screen.getByRole('button', { name: /בדיקת שמע/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /לימוד קודם/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /מהיר/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'הדפס דף עבודה' })).toBeTruthy();
    expect(screen.getByRole('link', { name: /חזור לדף הבית/ })).toBeTruthy();
  });

  it('starts the game from the start button', () => {
    render(<AutoStartScreen />);
    fireEvent.click(screen.getByRole('button', { name: /בואו נתחיל לשחק/ }));
    expect(startGame).toHaveBeenCalledTimes(1);
  });

  it('previews the items in a fold-out that speaks each one', () => {
    render(<AutoStartScreen />);
    expect(screen.getByText('כל החיות שנלמד:')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'חתול' }));
    expect(speakItemName).toHaveBeenCalledWith('cat');
  });
});

describe('GenericStartScreen props', () => {
  it('uses the given title, steps and start handler, and hides an empty item preview', () => {
    const onStart = vi.fn();
    render(
      <GenericStartScreen
        title="🧩 טטריס לילדים 🧩"
        subTitle="המשחק הכי כיפי בעולם!"
        gameSteps={[{ icon: '⬇️', title: 'חלקים נופלים', description: 'חלקים נופלים מלמעלה' }]}
        items={[]}
        customOnStart={onStart}
        buttonFromColor="amber"
        buttonToColor="orange"
        itemsTitle="איך משחקים:"
        customItemsRenderer={() => <div />}
      />,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'טטריס לילדים' })).toBeTruthy();
    expect(screen.getByText('חלקים נופלים: חלקים נופלים מלמעלה')).toBeTruthy();
    expect(screen.queryByText('איך משחקים:')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /בואו נתחיל לשחק/ }));
    expect(onStart).toHaveBeenCalledTimes(1);
    expect(startGame).not.toHaveBeenCalled();
  });
});

const THEME: ArcadeTheme = {
  gradientClass: 'from-sky-100 to-blue-200',
  buttonClass: 'from-blue-600 to-cyan-700',
  accentClass: 'text-blue-800',
  cellClass: 'bg-sky-50',
};

describe('ArcadeMenuPanel', () => {
  it('renders the arcade menu as the card, with steps and extra controls inside it', () => {
    const onStart = vi.fn();
    render(
      <ArcadeMenuPanel
        theme={THEME}
        emoji="🎣"
        title="דיג מילים"
        subtitle="תפוס את הדג הנכון לפי השאלה!"
        hint="לחץ על הדג הנכון כדי לדוג אותו"
        steps={[{ emoji: '👀', label: 'קרא את השאלה' }, { emoji: '🎣', label: 'לחץ לדוג!' }]}
        startLabel="🎮 בואו נדוג!"
        onStart={onStart}
      >
        <p>בחר רמת קושי:</p>
      </ArcadeMenuPanel>,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'דיג מילים' }).className).toContain('text-blue-800');
    expect(screen.getByText('לחץ על הדג הנכון כדי לדוג אותו')).toBeTruthy();
    expect(screen.getByText('קרא את השאלה')).toBeTruthy();
    expect(screen.getByText('בחר רמת קושי:')).toBeTruthy();
    expect(screen.getByRole('link', { name: /חזור לדף הבית/ })).toBeTruthy();
    const start = screen.getByRole('button', { name: '🎮 בואו נדוג!' });
    expect(start.className).toContain('from-blue-600');
    fireEvent.click(start);
    expect(onStart).toHaveBeenCalledTimes(1);
  });
});

describe('ArcadeResultPanel', () => {
  it('shows the stats in the result card and restarts', () => {
    const onRestart = vi.fn();
    const onMenu = vi.fn();
    render(
      <ArcadeResultPanel
        theme={THEME}
        medal="🥇"
        title="כל הכבוד!"
        subtitle="תפסת 5 מתוך 6 דגים!"
        stats={[{ value: 5, label: 'דגים שתפסת' }, { value: '83%', label: 'דיוק', valueClass: 'text-green-600' }]}
        onRestart={onRestart}
        secondaryAction={{ label: 'תפריט', onClick: onMenu }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'כל הכבוד!' })).toBeTruthy();
    expect(screen.getByText('דגים שתפסת')).toBeTruthy();
    expect(screen.getByText('83%').className).toContain('text-green-600');
    fireEvent.click(screen.getByRole('button', { name: '🔄 שחק שוב' }));
    fireEvent.click(screen.getByRole('button', { name: 'תפריט' }));
    expect(onRestart).toHaveBeenCalledTimes(1);
    expect(onMenu).toHaveBeenCalledTimes(1);
  });
});
