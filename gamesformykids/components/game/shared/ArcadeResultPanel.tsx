'use client';
import type { ReactNode } from 'react';
import MenuScreen from './MenuScreen';
import GameResultCard from './GameResultCard';
import { HowToPlay } from '@/components/shared/screens/HowToPlay';
import type { StartScreenTheme } from '@/components/shared/screens/startScreenTheme';

/**
 * Colours shared by the arcade menu and result cards: the same shape as the card games' start
 * screen theme. All values are full Tailwind classes, e.g.
 * { gradientClass: 'from-sky-100 to-blue-200', buttonClass: 'from-blue-600 to-cyan-700',
 *   accentClass: 'text-blue-800 dark:text-blue-300', cellClass: 'bg-sky-50' }.
 */
export type ArcadeTheme = StartScreenTheme;

/** Stat cells use the theme tint, dimmed to the card in dark mode (as HowToPlay does). */
const cellBg = (theme: ArcadeTheme) => `${theme.cellClass} dark:bg-gray-700/60`;

interface MenuProps {
  theme: ArcadeTheme;
  emoji: string;
  title: string;
  subtitle: string;
  hint?: string;
  steps?: Array<{ emoji: string; label: string }>;
  startLabel: string;
  onStart: () => void;
  /** Extra content (e.g. a difficulty picker) shown in the card above the start button. */
  children?: ReactNode;
}

/** Menu of the full-page arcade games: the shared card display (MenuScreen), with how to play inside the card. */
export function ArcadeMenuPanel({ theme, emoji, title, subtitle, hint, steps, startLabel, onStart, children }: MenuProps) {
  return (
    <MenuScreen
      gradientClass={theme.gradientClass}
      emoji={emoji}
      title={title}
      titleColor={theme.accentClass}
      description={subtitle}
      hint={hint}
      onStart={onStart}
      startLabel={startLabel}
      buttonClass={theme.buttonClass}
    >
      {steps && (
        <HowToPlay
          steps={steps.map((s) => ({ icon: s.emoji, text: s.label }))}
          className={theme.cellClass}
        />
      )}
      {children}
    </MenuScreen>
  );
}

interface ResultProps {
  theme: ArcadeTheme;
  /** Medal / trophy emoji — use `medalFor(pct)`. */
  medal: string;
  title: string;
  subtitle?: string;
  /** `valueClass` replaces the theme accent of that value, e.g. "text-green-600" for accuracy. */
  stats: Array<{ value: string | number; label: string; valueClass?: string }>;
  restartLabel?: string;
  onRestart: () => void;
  secondaryAction?: { label: string; onClick: () => void };
}

/** Result of the full-page arcade games: the shared result card (GameResultCard) in the arcade theme. */
export function ArcadeResultPanel({
  theme, medal, title, subtitle, stats, restartLabel = '🔄 שחק שוב', onRestart, secondaryAction,
}: ResultProps) {
  return (
    <GameResultCard
      emoji={medal}
      title={title}
      subtitle={subtitle}
      gradientClass={theme.gradientClass}
      // One stat fills the row instead of half of a two-column grid.
      stats={stats.map((s) => ({
        value: s.value,
        label: s.label,
        bgClass: cellBg(theme),
        textClass: s.valueClass ?? theme.accentClass,
        labelClass: 'text-gray-600 dark:text-gray-300',
      }))}
      buttonClass={theme.buttonClass}
      onRestart={onRestart}
      restartLabel={restartLabel}
      {...(secondaryAction && { secondaryAction })}
      // As before the move to the card: no confetti, success sound or spoken praise here
      // (letter-slicer speaks its own score when the game ends).
      celebrate={false}
    />
  );
}
