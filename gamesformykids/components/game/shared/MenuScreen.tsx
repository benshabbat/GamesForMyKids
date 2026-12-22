'use client';

import type { Key, ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useKeyboardControls } from '@/hooks/shared/game-controls/useKeyboardControls';
import { ROUTES } from '@/lib/constants/routes';
import { MENU_LOOKS, type MenuLook } from './menuLooks';

export { MENU_LOOKS, type MenuLook };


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

/** Only a pictograph leads the default start label: a letter icon ("א") would read as a word. */
const LEADS_WITH_EMOJI = /^\p{Extended_Pictographic}/u;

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
      {heading}
      {children && (look.body ? <div className={look.body}>{children}</div> : children)}
      {!children && onStart && look.spacer && <div className={look.spacer} />}
      {onStart && (
        <button onClick={onStart} className={cx(look.button, buttonClass)}>
          {startLabel ?? `${typeof emoji === 'string' && LEADS_WITH_EMOJI.test(emoji) ? `${emoji} ` : ''}התחל!`}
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

interface MenuRulesProps {
  /** One line each: the short "how to play" of the game. */
  items: readonly ReactNode[];
  /** The box's light background in the game's accent, e.g. "bg-emerald-50". */
  accentClass?: string;
}

/** The "how to play" list inside a menu card (pass it as a child of MenuScreen). */
export function MenuRules({ items, accentClass = 'bg-gray-50' }: MenuRulesProps) {
  return (
    <ul className={cx(accentClass, 'dark:bg-gray-700/50 rounded-2xl p-4 text-sm text-gray-600 dark:text-gray-300 space-y-1.5')}>
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}
