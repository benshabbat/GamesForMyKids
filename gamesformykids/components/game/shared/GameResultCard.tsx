'use client';
import { Fragment, type CSSProperties, type ReactNode } from 'react';
import Link from 'next/link';
import { GameCompletionCelebration } from './GameCompletionCelebration';
import CategoryTrophyOverlay from './CategoryTrophyOverlay';
import GameRatingPrompt from './GameRatingPrompt';
import { useShareScore } from '@/hooks/shared/social/useShareScore';
import { useCategoryTrophyOverlay } from '@/hooks/shared/progress/useCategoryTrophyOverlay';
import { useGameResultCard } from '@/hooks/shared/progress/useGameResultCard';
import WhatsAppShareButton from '@/components/shared/buttons/WhatsAppShareButton';
import ShareCardButton from '@/components/shared/buttons/ShareCardButton';
import { PRESETS, type ResultClasses, type ResultVariant, type Slot } from './gameResultPresets';
import { CertificateButton } from './resultCardParts';
import { useCountUp } from '@/hooks/shared/ui/useCountUp';

export type { ResultClasses, ResultVariant };
export { scoreBestStats, CertificateButton } from './resultCardParts';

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

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ');

/** Grid columns by stat count; anything else gets two. */
const STAT_COLUMNS: Record<number, string> = { 1: 'grid-cols-1', 3: 'grid-cols-3' };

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
  /** Stat cells shown after `children`. One fills the row, two or four make two columns, three make three. */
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
  const statsClass = classes.stats ?? (variant === 'plain' ? p.stats : cx(p.stats, STAT_COLUMNS[stats?.length ?? 0] ?? 'grid-cols-2'));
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
