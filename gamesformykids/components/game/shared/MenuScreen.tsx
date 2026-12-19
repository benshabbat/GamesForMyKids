'use client';

import type { Key, ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKeyboardControls } from '@/hooks/shared/game-controls/useKeyboardControls';
import { ROUTES } from '@/lib/constants/routes';

/** Class strings for each part of a menu screen. */
export interface MenuLook {
  /** Outer element (the background is added from `gradientClass` / `background`). */
  frame: string;
  /** Wrapper inside the frame: a white card or a centred column. */
  card?: string;
  /** Wrapper around emoji, title, description, hint and best. */
  header?: string;
  emoji: string;
  title: string;
  titleColor?: string;
  description: string;
  descriptionColor?: string;
  hint?: string;
  best?: string;
  /** Wrapper around `children`. */
  body?: string;
  /** Rendered before the start button when there are no children. */
  spacer?: string;
  /** Start button (`buttonClass` is appended). */
  button?: string;
  /** Home link + Escape goes home. */
  nav?: boolean;
}

/** The menu looks used across the site. */
export const MENU_LOOKS = {
  /** Custom games: white card, home link. */
  card: {
    frame: 'min-h-screen flex items-center justify-center p-4',
    card: 'bg-white dark:bg-gray-800 rounded-3xl p-8 text-center shadow-2xl max-w-sm w-full',
    emoji: 'text-6xl mb-4',
    title: 'text-3xl font-black mb-2',
    titleColor: 'text-gray-700 dark:text-gray-100',
    description: 'text-base mb-2',
    descriptionColor: 'text-gray-500 dark:text-gray-300',
    hint: 'text-gray-500 dark:text-gray-400 text-sm mb-4',
    best: 'text-yellow-600 font-bold mb-4',
    body: 'mb-6',
    spacer: 'mb-2',
    button: 'w-full py-4 rounded-2xl bg-gradient-to-r text-white font-black text-xl hover:opacity-90 active:scale-95 transition-[transform,opacity]',
    nav: true,
  },
  /** Quiz games: white card, large emoji. */
  quiz: {
    frame: 'min-h-screen flex flex-col items-center justify-center p-4',
    card: 'bg-white rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md w-full text-center',
    emoji: 'text-8xl mb-6',
    title: 'text-3xl font-bold mb-2',
    description: 'mb-5',
    descriptionColor: 'text-gray-500',
    button: 'w-full py-4 rounded-2xl text-white text-xl font-bold transition-opacity shadow-lg',
  },
  /** Heading at the top of the page, options below. */
  page: {
    frame: 'min-h-screen p-4',
    card: 'max-w-xl mx-auto',
    header: 'text-center mb-8',
    emoji: 'text-6xl mb-3',
    title: 'text-3xl font-bold mb-2',
    description: '',
  },
  /** Centred heading and options, no card. */
  plain: {
    frame: 'min-h-screen flex flex-col items-center justify-center p-6',
    emoji: 'text-6xl mb-4',
    title: 'text-3xl font-bold mb-2',
    description: 'mb-8 text-center',
    descriptionColor: 'text-gray-600',
  },
  /** Centred large heading, options below, no card. */
  hero: {
    frame: 'min-h-screen flex flex-col items-center justify-center p-4',
    header: 'text-center mb-8',
    emoji: 'text-6xl mb-4',
    title: 'text-4xl font-bold mb-2',
    description: 'text-lg',
  },
  /** White card holding a list of options. */
  picker: {
    frame: 'min-h-screen flex flex-col items-center justify-center p-6',
    card: 'bg-white rounded-3xl shadow-xl p-8 max-w-sm w-full text-center',
    emoji: 'text-6xl mb-3',
    title: 'text-3xl font-extrabold mb-2',
    description: 'mb-6',
  },
  /** Drawn over a canvas. */
  overlay: {
    frame: 'absolute inset-0 flex items-center justify-center',
    card: 'bg-white rounded-3xl p-7 text-center shadow-2xl',
    emoji: 'mb-2',
    title: 'font-black mb-1',
    description: 'text-gray-500 text-sm mb-5',
    best: 'text-yellow-600 font-bold mb-3',
    button: 'w-full py-4 rounded-2xl text-white font-black text-xl active:scale-95 transition-transform',
  },
} satisfies Record<string, MenuLook>;

export interface MenuScreenProps {
  look?: MenuLook;
  /** Tailwind gradient stops, e.g. "from-green-50 to-teal-100". */
  gradientClass?: string | undefined;
  /** CSS background, for colours Tailwind classes don't cover. */
  background?: string | undefined;
  emoji: ReactNode;
  title: ReactNode;
  description: ReactNode;
  titleColor?: string | undefined;
  descriptionColor?: string | undefined;
  animateEmoji?: boolean | undefined;
  /** Extra line under the description (rules, time per question…). */
  hint?: ReactNode;
  best?: number | undefined;
  bestSuffix?: string | undefined;
  /** Picker slot: categories, modes, difficulty, rules… */
  children?: ReactNode;
  onStart?: (() => void) | undefined;
  startLabel?: string | undefined;
  buttonClass?: string | undefined;
  /** Rendered after the start button. */
  footer?: ReactNode;
}

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(' ');

/** The one menu/start screen: emoji, title, description, picker slot and start button. */
export default function MenuScreen({
  look = MENU_LOOKS.card,
  gradientClass,
  background,
  emoji,
  title,
  description,
  titleColor,
  descriptionColor,
  animateEmoji = false,
  hint,
  best,
  bestSuffix,
  children,
  onStart,
  startLabel,
  buttonClass,
  footer,
}: MenuScreenProps) {
  const heading = (
    <>
      <div className={cx(look.emoji, animateEmoji && 'motion-safe:animate-bounce')}>{emoji}</div>
      <h1 className={cx(look.title, titleColor ?? look.titleColor)}>{title}</h1>
      <p className={cx(look.description, descriptionColor ?? look.descriptionColor)}>{description}</p>
      {hint && <p className={look.hint}>{hint}</p>}
      {best !== undefined && best > 0 && (
        <p className={look.best}>🏆 שיא: {best}{bestSuffix}</p>
      )}
    </>
  );

  const content = (
    <>
      {look.header ? <div className={look.header}>{heading}</div> : heading}
      {children && (look.body ? <div className={look.body}>{children}</div> : children)}
      {!children && onStart && look.spacer && <div className={look.spacer} />}
      {onStart && (
        <button onClick={onStart} className={cx(look.button, buttonClass)}>
          {startLabel ?? `${typeof emoji === 'string' ? `${emoji} ` : ''}התחל!`}
        </button>
      )}
      {footer}
      {look.nav && <HomeLink />}
    </>
  );

  return (
    <div
      className={cx(look.frame, gradientClass && `bg-gradient-to-br ${gradientClass}`)}
      dir="rtl"
      style={background ? { background } : undefined}
    >
      {look.card ? <div className={look.card}>{content}</div> : content}
    </div>
  );
}

function HomeLink() {
  const router = useRouter();
  // Same destination as the link (and as the game nav's own Esc). useKeyboardControls calls
  // preventDefault(), so the nav's handler stands down instead of navigating a second time;
  // router.back() here used to race it, and could leave the site after a direct visit.
  useKeyboardControls({ Escape: () => router.push(ROUTES.HOME) });
  return (
    <Link
      href={ROUTES.HOME}
      className="mt-4 flex items-center justify-center gap-1.5 w-full py-2 text-gray-500 dark:text-gray-400 text-sm hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
    >
      <span aria-hidden>🏠</span>
      <span>חזור לדף הבית</span>
    </Link>
  );
}

interface MenuOptionsProps<T> {
  items: readonly T[];
  onSelect: (item: T, index: number) => void;
  className?: string;
  itemClassName: string | ((item: T, index: number) => string);
  renderItem?: (item: T, index: number) => ReactNode;
  getKey?: (item: T, index: number) => Key;
}

/** A list/grid of buttons that each start the game with their item. */
export function MenuOptions<T>({ items, onSelect, className, itemClassName, renderItem, getKey }: MenuOptionsProps<T>) {
  return (
    <div className={className}>
      {items.map((item, i) => (
        <button
          key={getKey ? getKey(item, i) : typeof item === 'string' || typeof item === 'number' ? item : i}
          onClick={() => onSelect(item, i)}
          className={typeof itemClassName === 'string' ? itemClassName : itemClassName(item, i)}
        >
          {renderItem ? renderItem(item, i) : String(item)}
        </button>
      ))}
    </div>
  );
}
