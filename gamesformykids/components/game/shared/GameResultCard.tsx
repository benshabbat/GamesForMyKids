'use client';
import { Fragment, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import { GameCompletionCelebration } from './GameCompletionCelebration';
import CategoryTrophyOverlay from './CategoryTrophyOverlay';
import GameRatingPrompt from './GameRatingPrompt';
import { useShareScore } from '@/hooks/shared/social/useShareScore';
import { useCategoryTrophyOverlay } from '@/hooks/shared/progress/useCategoryTrophyOverlay';
import { useGameResultCard } from '@/hooks/shared/progress/useGameResultCard';
import { printCertificate } from '@/lib/utils/game/printCertificate';
import WhatsAppShareButton from '@/components/shared/buttons/WhatsAppShareButton';
import ShareCardButton from '@/components/shared/buttons/ShareCardButton';

export interface ResultStat {
  value: ReactNode;
  label: ReactNode;
  /** Colour classes, added to the variant's cell / value / label sizing. */
  bgClass?: string;
  textClass?: string;
  labelClass?: string;
  /** Counts a numeric value up from 0 (first such stat only); the new-record banner waits for it. */
  countUp?: boolean;
}

export interface ResultAction {
  label: ReactNode;
  onClick?: (() => void) | undefined;
  /** Renders a link instead of a button. */
  href?: string;
  /** Full classes; replaces the variant's style for this action. */
  className?: string;
}

/**
 * page    — gradient page with a white card, holiday badge and confetti (the default).
 * overlay — compact card over a running canvas.
 * plain   — content straight on a full-screen background; no card, badge or confetti unless asked.
 */
export type ResultVariant = 'page' | 'overlay' | 'plain';

type Slot =
  | 'root' | 'card' | 'emoji' | 'title' | 'subtitle' | 'banner' | 'body'
  | 'stats' | 'stat' | 'statValue' | 'statLabel' | 'actions' | 'button' | 'secondary';

/** Per-slot class overrides. Each replaces the variant's classes for that slot; '' drops a wrapper (card / body / actions). */
export type ResultClasses = Partial<Record<Slot, string>>;

const BANNER = 'rounded-2xl bg-linear-to-l from-yellow-400 to-amber-500 text-white font-black motion-safe:animate-bounce shadow-md';
const PLAIN_BUTTON = 'font-bold text-xl px-10 py-4 rounded-2xl shadow-xl transition active:scale-95';

const PRESETS: Record<ResultVariant, Record<Slot, string>> = {
  page: {
    root: 'min-h-screen flex items-center justify-center p-4',
    card: 'bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 text-center max-w-sm w-full',
    emoji: 'text-6xl mb-3',
    title: 'text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4',
    subtitle: 'text-gray-600 mb-4',
    banner: `mb-4 px-4 py-2 text-lg ${BANNER}`,
    body: 'mb-6',
    stats: 'grid gap-3',
    stat: 'rounded-2xl p-3',
    statValue: 'text-3xl font-black',
    statLabel: 'text-xs',
    actions: 'flex gap-3',
    button: 'flex-1 py-4 rounded-2xl bg-linear-to-l text-white font-bold hover:opacity-90 active:scale-95 transition-[transform,opacity]',
    secondary: 'flex-1 py-4 rounded-2xl border-2 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors',
  },
  overlay: {
    root: 'absolute inset-0 flex items-center justify-center rounded-3xl',
    card: 'bg-white rounded-3xl text-center shadow-2xl p-7 w-72',
    emoji: 'text-5xl mb-2',
    title: 'text-2xl font-black text-gray-800 mb-3',
    subtitle: 'text-gray-600 mb-3',
    banner: `mb-3 px-3 py-1.5 text-base ${BANNER}`,
    body: '',
    stats: 'grid gap-3 mb-5',
    stat: 'rounded-2xl p-3',
    statValue: 'text-3xl font-black',
    statLabel: 'text-sm',
    actions: '',
    button: 'w-full py-4 text-xl rounded-2xl text-white font-black shadow-lg hover:opacity-90 active:scale-95 transition-[transform,opacity]',
    secondary: 'w-full mt-3 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-colors',
  },
  plain: {
    root: 'min-h-screen flex flex-col items-center justify-center p-6',
    card: '',
    emoji: 'text-6xl mb-4',
    title: 'text-3xl font-bold mb-2',
    subtitle: 'text-xl mb-6',
    banner: `mb-4 px-4 py-2 text-lg ${BANNER}`,
    body: '',
    stats: 'flex gap-4 mb-8',
    stat: 'text-center rounded-xl p-4 min-w-24',
    statValue: 'text-3xl font-bold',
    statLabel: 'text-sm',
    actions: 'flex gap-3 flex-wrap justify-center',
    button: PLAIN_BUTTON,
    secondary: `${PLAIN_BUTTON} bg-white/10 hover:opacity-80`,
  },
};

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ');

/** A div with the given classes, or nothing around the children when the classes are ''. */
function Wrap({ className, children }: { className: string; children: ReactNode }) {
  return className ? <div className={className}>{children}</div> : <Fragment>{children}</Fragment>;
}

function ActionButton({ action, className }: { action: ResultAction; className: string }) {
  return action.href ? (
    <Link href={action.href} className={className}>{action.label}</Link>
  ) : (
    <button onClick={action.onClick} className={className}>{action.label}</button>
  );
}

/** Counts up to `target` in 20 steps over 0.6s; `done` turns true once it gets there. */
function useCountUp(target: number) {
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (target === 0) return;
    const steps = 20;
    const increment = target / steps;
    let current = 0;
    const id = setInterval(() => {
      current += increment;
      if (current >= target) {
        setShown(target);
        setDone(true);
        clearInterval(id);
      } else {
        setShown(Math.round(current));
      }
    }, 600 / steps);
    return () => clearInterval(id);
  }, [target]);
  return { shown, done };
}

interface ScoreCellOptions {
  label?: string | undefined;
  bgClass?: string | undefined;
  textClass?: string | undefined;
  labelClass?: string | undefined;
  /** Unit after both numbers, e.g. "m". */
  suffix?: string;
  /** Count a numeric score up (no suffix then). */
  countUp?: boolean;
}

/** Score + best ("שיא") cells of the score-chasing games. */
export function scoreBestStats(
  score: number | string,
  best: number | string,
  {
    label = 'ניקוד',
    bgClass = 'bg-gray-50',
    textClass = 'text-gray-700',
    labelClass = 'text-gray-400',
    suffix = '',
    countUp = false,
  }: ScoreCellOptions = {},
): ResultStat[] {
  return [
    { value: countUp ? score : `${score}${suffix}`, label, bgClass, textClass, labelClass, countUp },
    { value: `${best}${suffix}`, label: 'שיא', bgClass: 'bg-yellow-50', textClass: 'text-yellow-500', labelClass: 'text-yellow-400' },
  ];
}

export function CertificateButton({ emoji, title, scorePercent }: { emoji: string; title: string; scorePercent: number }) {
  return (
    <button
      onClick={() => printCertificate({ emoji, title, scorePercent })}
      className="mt-3 w-full py-2.5 rounded-2xl border-2 border-amber-200 text-amber-600 font-semibold text-sm hover:bg-amber-50 active:scale-95 transition-[transform,background-color]"
    >
      🖨️ הדפס תעודה
    </button>
  );
}

interface Props {
  variant?: ResultVariant;
  emoji: string;
  /** Replaces the emoji line (e.g. a drawn clock). */
  header?: ReactNode;
  title: string;
  subtitle?: ReactNode;
  /** Gradient stops of the page background, e.g. "from-green-50 to-teal-100". */
  gradientClass?: string;
  /** Full background classes of the frame (overlay backdrop, plain page); wins over gradientClass. */
  bgClass?: string;
  /** Inline background of the frame, for gradients Tailwind can't express. */
  bgStyle?: CSSProperties;
  classes?: ResultClasses;
  /** Stat cells shown after `children`. Two or four make two columns, three make three. */
  stats?: ResultStat[];
  /** Colour classes of the restart button (drawn as a left gradient on `page`). */
  buttonClass?: string;
  onRestart?: () => void;
  restartLabel?: string;
  secondaryAction?: ResultAction;
  /** Replaces the restart / secondary buttons. */
  actions?: ResultAction[];
  animateEmoji?: boolean;
  /** Share text passed to Web Share API / clipboard. Omit to hide share button. */
  shareText?: string;
  /** Pass score + best to surface a "🏆 שיא חדש!" banner when score equals best. */
  score?: number;
  best?: number;
  /** Enables 👍/👎 rating buttons and "next game" link. */
  gameType?: string;
  /** 0-100; when >= 80 shows a print-certificate button. */
  scorePercent?: number;
  /** Confetti; by default on `page` for any result but an explicit zero score. */
  celebrate?: boolean;
  perfect?: boolean;
  /** Replaces the built-in share / certificate / next game / rating buttons. */
  footer?: ReactNode;
  children?: ReactNode;
}

/**
 * The one result screen: frame, emoji, title, stats, buttons and the rewards around them.
 * Games pass their colours, texts and stats; `classes` restyles a slot where a game looks different.
 */
export default function GameResultCard({
  variant = 'page',
  emoji,
  header,
  title,
  subtitle,
  gradientClass,
  bgClass,
  bgStyle,
  classes = {},
  stats,
  buttonClass,
  onRestart,
  restartLabel = '🔄 שוב',
  secondaryAction,
  actions,
  animateEmoji = false,
  shareText,
  score,
  best,
  gameType,
  scorePercent,
  celebrate,
  perfect = false,
  footer,
  children,
}: Props) {
  const p: Record<Slot, string> = { ...PRESETS[variant], ...classes };
  const { share, copied } = useShareScore();
  const { holiday, nextGame, isNewRecord, showCertificate, showCelebration } =
    useGameResultCard({ gameType, score, best, scorePercent });
  const { trophy, dismiss: dismissTrophy } = useCategoryTrophyOverlay(gameType);
  const countStat = stats?.find((s) => s.countUp && typeof s.value === 'number');
  const counter = useCountUp(typeof countStat?.value === 'number' ? countStat.value : 0);

  const background = bgClass ?? (gradientClass ? `bg-linear-to-br ${gradientClass}` : variant === 'overlay' ? 'bg-black/60' : '');
  const showConfetti = celebrate ?? (variant === 'page' && showCelebration);
  const showBanner = isNewRecord && (!countStat || counter.done);
  // Plain stats sit in a row; the card variants lay them out on a grid.
  const statsClass = classes.stats ?? (variant === 'plain' ? p.stats : cx(p.stats, stats?.length === 3 ? 'grid-cols-3' : 'grid-cols-2'));
  const buttons = actions ?? [
    { label: restartLabel, onClick: onRestart, className: cx(p.button, buttonClass) },
    ...(secondaryAction ? [{ ...secondaryAction, className: secondaryAction.className ?? p.secondary }] : []),
  ];

  return (
    <div className={cx(p.root, background)} style={bgStyle} dir="rtl">
      {showConfetti && <GameCompletionCelebration isPerfect={perfect} />}
      {trophy && <CategoryTrophyOverlay categoryTitle={trophy.title} onDismiss={dismissTrophy} />}
      <Wrap className={p.card}>
        {variant === 'page' && holiday && (
          <div className="mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-linear-to-l from-amber-400 to-yellow-300 text-amber-900 text-sm font-bold shadow-sm">
            <span>{holiday.emoji}</span>
            <span>חג שמח! {holiday.name}</span>
          </div>
        )}
        {header ?? <div className={cx(p.emoji, animateEmoji && 'motion-safe:animate-bounce')}>{emoji}</div>}
        <h2 className={p.title}>{title}</h2>
        {subtitle && <p className={p.subtitle}>{subtitle}</p>}
        {showBanner && <div className={p.banner}>🏆 שיא חדש!</div>}
        {(children || stats) && (
          <Wrap className={p.body}>
            {children}
            {stats && (
              <div className={statsClass}>
                {stats.map((s, i) => (
                  <div key={i} className={cx(p.stat, s.bgClass) || undefined}>
                    <p className={cx(p.statValue, s.textClass, s === countStat && 'tabular-nums')}>
                      {s === countStat ? counter.shown : s.value}
                    </p>
                    <p className={cx(p.statLabel, s.labelClass)}>{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </Wrap>
        )}
        <Wrap className={p.actions}>
          {buttons.map((a, i) => (
            <ActionButton key={i} action={a} className={a.className ?? p.button} />
          ))}
        </Wrap>
        {footer ?? (
          <>
            {shareText && (
              <>
                <button
                  onClick={() => share(shareText)}
                  className="mt-3 w-full py-2.5 rounded-2xl border-2 border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 font-semibold text-sm hover:bg-gray-50 dark:hover:bg-gray-700 active:scale-95 transition-[transform,colors]"
                >
                  {copied ? '✅ הועתק!' : '📤 שתף את הניקוד'}
                </button>
                <WhatsAppShareButton text={shareText} />
              </>
            )}
            {gameType && score !== undefined && (
              <ShareCardButton gameEmoji={emoji} gameTitle={title} score={score} pct={scorePercent} />
            )}
            {showCertificate && <CertificateButton emoji={emoji} title={title} scorePercent={scorePercent!} />}
            {nextGame && (
              <Link
                href={nextGame.href}
                className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-2xl border-2 border-indigo-100 text-indigo-600 font-semibold text-sm hover:bg-indigo-50 active:scale-95 transition-[transform,colors]"
              >
                <span>המשחק הבא: {nextGame.emoji} {nextGame.title}</span>
                <span aria-hidden>←</span>
              </Link>
            )}
            {gameType && <GameRatingPrompt gameType={gameType} />}
          </>
        )}
      </Wrap>
    </div>
  );
}
