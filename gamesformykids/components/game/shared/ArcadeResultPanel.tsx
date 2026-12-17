'use client';
import type { ReactNode } from 'react';

/** Colour theme shared by the arcade menu and result screens. All values are full Tailwind classes. */
export interface ArcadeTheme {
  /** Full-screen background, e.g. "bg-linear-to-b from-blue-900 to-blue-700" */
  bgClass: string;
  /** Text colour of headings / body, e.g. "text-white" */
  textClass?: string;
  /** Text colour of the secondary lines */
  mutedClass?: string;
  /** Background + text of the stat / step cards */
  cardClass?: string;
  /** Start / restart button colours */
  buttonClass?: string;
}

const DEFAULT_THEME: Required<Omit<ArcadeTheme, 'bgClass'>> = {
  textClass: 'text-white',
  mutedClass: 'text-blue-200',
  cardClass: 'bg-white/10',
  buttonClass: 'bg-yellow-400 hover:bg-yellow-300 text-yellow-900',
};

function resolve(theme: ArcadeTheme) {
  return { ...DEFAULT_THEME, ...theme };
}

const BUTTON_BASE = 'font-bold text-xl px-10 py-4 rounded-2xl shadow-xl transition active:scale-95';

interface MenuProps {
  theme: ArcadeTheme;
  emoji: string;
  title: string;
  subtitle: string;
  hint?: string;
  steps?: Array<{ emoji: string; label: string }>;
  startLabel: string;
  onStart: () => void;
  /** Extra content (e.g. a difficulty picker) shown above the start button. */
  children?: ReactNode;
}

/** Shared menu screen of the full-page arcade games. */
export function ArcadeMenuPanel({ theme, emoji, title, subtitle, hint, steps, startLabel, onStart, children }: MenuProps) {
  const t = resolve(theme);
  return (
    <div className={`min-h-screen flex flex-col items-center justify-center ${theme.bgClass} p-6 text-center ${t.textClass}`} dir="rtl">
      <div className="text-7xl mb-4">{emoji}</div>
      <h1 className="text-4xl font-bold mb-2">{title}</h1>
      <p className={`text-xl mb-2 ${t.mutedClass}`}>{subtitle}</p>
      {hint && <p className={`text-sm mb-8 opacity-80 ${t.mutedClass}`}>{hint}</p>}
      {steps && (
        <div className={`${t.cardClass} rounded-xl p-4 mb-8 max-w-sm w-full`}>
          <div className="flex gap-4 text-sm text-center">
            {steps.map((s) => (
              <div key={s.label} className="flex-1"><div className="text-2xl mb-1">{s.emoji}</div><div>{s.label}</div></div>
            ))}
          </div>
        </div>
      )}
      {children}
      <button onClick={onStart} className={`${BUTTON_BASE} ${t.buttonClass}`}>{startLabel}</button>
    </div>
  );
}

interface ResultProps {
  theme: ArcadeTheme;
  /** Medal / trophy emoji — use `medalFor(pct)`. */
  medal: string;
  title: string;
  subtitle?: string;
  stats: Array<{ value: string | number; label: string; valueClass?: string }>;
  restartLabel?: string;
  onRestart: () => void;
  secondaryAction?: { label: string; onClick: () => void };
}

/** Shared result screen of the full-page arcade games: medal, title, stat cards and a restart button. */
export function ArcadeResultPanel({
  theme, medal, title, subtitle, stats, restartLabel = '🔄 שחק שוב', onRestart, secondaryAction,
}: ResultProps) {
  const t = resolve(theme);
  return (
    <div className={`min-h-screen flex flex-col items-center justify-center ${theme.bgClass} p-6 text-center ${t.textClass}`} dir="rtl">
      <div className="text-6xl mb-4">{medal}</div>
      <h1 className="text-3xl font-bold mb-2">{title}</h1>
      {subtitle && <p className={`text-xl mb-6 ${t.mutedClass}`}>{subtitle}</p>}
      <div className="flex gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className={`text-center ${t.cardClass} rounded-xl p-4 min-w-24`}>
            <div className={`text-3xl font-bold ${s.valueClass ?? 'text-yellow-400'}`}>{s.value}</div>
            <div className={`text-sm ${t.mutedClass}`}>{s.label}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-3 flex-wrap justify-center">
        <button onClick={onRestart} className={`${BUTTON_BASE} ${t.buttonClass}`}>{restartLabel}</button>
        {secondaryAction && (
          <button
            onClick={secondaryAction.onClick}
            className={`${BUTTON_BASE} ${t.cardClass} hover:opacity-80`}
          >
            {secondaryAction.label}
          </button>
        )}
      </div>
    </div>
  );
}
