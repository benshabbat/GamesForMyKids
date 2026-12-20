/**
 * Per-variant class presets for GameResultCard.
 */
/**
 * page    — gradient page with a white card, holiday badge and confetti (the default).
 * overlay — compact card over a running canvas.
 * plain   — content straight on a full-screen background; no card, badge or confetti unless asked.
 */
export type ResultVariant = 'page' | 'overlay' | 'plain';

export type Slot =
  | 'root' | 'card' | 'emoji' | 'title' | 'subtitle' | 'banner' | 'body'
  | 'stats' | 'stat' | 'statValue' | 'statLabel' | 'actions' | 'button' | 'secondary';

/** Per-slot class overrides. Each replaces the variant's classes for that slot; '' drops a wrapper (card / body / actions). */
export type ResultClasses = Partial<Record<Slot, string>>;

const BANNER = 'rounded-2xl bg-linear-to-l from-yellow-400 to-amber-500 text-white font-black motion-safe:animate-bounce shadow-md';
const PLAIN_BUTTON = 'font-bold text-xl px-10 py-4 rounded-2xl shadow-xl transition active:scale-95';

export const PRESETS: Record<ResultVariant, Record<Slot, string>> = {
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
