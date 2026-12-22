/**
 * Colours of a card-display start screen (MenuScreen's card look): the pastel page, the start
 * button, the title and the soft panels inside the card. All values are literal Tailwind classes.
 */
export interface StartScreenTheme {
  /** Page gradient stops, e.g. "from-green-100 to-emerald-200". */
  gradientClass: string;
  /** Start / restart button gradient stops, e.g. "from-green-600 to-emerald-700". */
  buttonClass: string;
  /** Title (and stat value) colour, e.g. "text-green-700 dark:text-green-300". */
  accentClass: string;
  /** Tint of the panels inside the card (how to play, stats), e.g. "bg-green-50". */
  cellClass: string;
}

/** Neutral toggle chip inside the white card (study first, speed mode, print). */
export const START_SCREEN_CHIP =
  'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100 dark:hover:bg-gray-600';

interface HueClasses {
  from100: string;
  to200: string;
  from600: string;
  to700: string;
  text: string;
  bg50: string;
}

// Game configs name the button colours by Tailwind hue ("teal", "cyan"). Tailwind only generates
// classes it finds spelled out in source, so each hue maps to literal classes here; interpolating
// `from-${hue}-100` would produce no styles at all. 600→700 keeps the white label readable; yellow-600
// is still too light (2.9:1 with white), so yellow's button and title start from amber.
const HUES: Record<string, HueClasses> = {
  red:     { from100: 'from-red-100',     to200: 'to-red-200',     from600: 'from-red-600',     to700: 'to-red-700',     text: 'text-red-700 dark:text-red-300',         bg50: 'bg-red-50' },
  orange:  { from100: 'from-orange-100',  to200: 'to-orange-200',  from600: 'from-orange-600',  to700: 'to-orange-700',  text: 'text-orange-700 dark:text-orange-300',   bg50: 'bg-orange-50' },
  amber:   { from100: 'from-amber-100',   to200: 'to-amber-200',   from600: 'from-amber-600',   to700: 'to-amber-700',   text: 'text-amber-700 dark:text-amber-300',     bg50: 'bg-amber-50' },
  yellow:  { from100: 'from-yellow-100',  to200: 'to-yellow-200',  from600: 'from-amber-600',   to700: 'to-yellow-700',  text: 'text-amber-700 dark:text-amber-300',     bg50: 'bg-yellow-50' },
  lime:    { from100: 'from-lime-100',    to200: 'to-lime-200',    from600: 'from-lime-600',    to700: 'to-lime-700',    text: 'text-lime-700 dark:text-lime-300',       bg50: 'bg-lime-50' },
  green:   { from100: 'from-green-100',   to200: 'to-green-200',   from600: 'from-green-600',   to700: 'to-green-700',   text: 'text-green-700 dark:text-green-300',     bg50: 'bg-green-50' },
  emerald: { from100: 'from-emerald-100', to200: 'to-emerald-200', from600: 'from-emerald-600', to700: 'to-emerald-700', text: 'text-emerald-700 dark:text-emerald-300', bg50: 'bg-emerald-50' },
  teal:    { from100: 'from-teal-100',    to200: 'to-teal-200',    from600: 'from-teal-600',    to700: 'to-teal-700',    text: 'text-teal-700 dark:text-teal-300',       bg50: 'bg-teal-50' },
  cyan:    { from100: 'from-cyan-100',    to200: 'to-cyan-200',    from600: 'from-cyan-600',    to700: 'to-cyan-700',    text: 'text-cyan-700 dark:text-cyan-300',       bg50: 'bg-cyan-50' },
  sky:     { from100: 'from-sky-100',     to200: 'to-sky-200',     from600: 'from-sky-600',     to700: 'to-sky-700',     text: 'text-sky-700 dark:text-sky-300',         bg50: 'bg-sky-50' },
  blue:    { from100: 'from-blue-100',    to200: 'to-blue-200',    from600: 'from-blue-600',    to700: 'to-blue-700',    text: 'text-blue-700 dark:text-blue-300',       bg50: 'bg-blue-50' },
  indigo:  { from100: 'from-indigo-100',  to200: 'to-indigo-200',  from600: 'from-indigo-600',  to700: 'to-indigo-700',  text: 'text-indigo-700 dark:text-indigo-300',   bg50: 'bg-indigo-50' },
  violet:  { from100: 'from-violet-100',  to200: 'to-violet-200',  from600: 'from-violet-600',  to700: 'to-violet-700',  text: 'text-violet-700 dark:text-violet-300',   bg50: 'bg-violet-50' },
  purple:  { from100: 'from-purple-100',  to200: 'to-purple-200',  from600: 'from-purple-600',  to700: 'to-purple-700',  text: 'text-purple-700 dark:text-purple-300',   bg50: 'bg-purple-50' },
  fuchsia: { from100: 'from-fuchsia-100', to200: 'to-fuchsia-200', from600: 'from-fuchsia-600', to700: 'to-fuchsia-700', text: 'text-fuchsia-700 dark:text-fuchsia-300', bg50: 'bg-fuchsia-50' },
  pink:    { from100: 'from-pink-100',    to200: 'to-pink-200',    from600: 'from-pink-600',    to700: 'to-pink-700',    text: 'text-pink-700 dark:text-pink-300',       bg50: 'bg-pink-50' },
  rose:    { from100: 'from-rose-100',    to200: 'to-rose-200',    from600: 'from-rose-600',    to700: 'to-rose-700',    text: 'text-rose-700 dark:text-rose-300',       bg50: 'bg-rose-50' },
};

/** Used when a game names no hue, or one Tailwind doesn't have. */
const FALLBACK = { from: 'indigo', to: 'purple' } as const;

/** "teal", or the hue of a ready-made class ("from-teal-400" → "teal"). */
function hueOf(color: string | undefined): string | undefined {
  return color?.trim().replace(/^(from|via|to)-/, '').replace(/-\d+$/, '');
}

/**
 * The start screen colours of a game, from the two hues its config names for the start button
 * (`colors.button.from` / `.to`): the page is the pastel of that pair, the button its strong shade.
 */
export function getStartScreenTheme(from: string | undefined, to: string | undefined): StartScreenTheme {
  const a = HUES[hueOf(from) ?? ''] ?? HUES[FALLBACK.from]!;
  const b = HUES[hueOf(to) ?? ''] ?? HUES[hueOf(from) ?? ''] ?? HUES[FALLBACK.to]!;
  return {
    gradientClass: `${a.from100} ${b.to200}`,
    buttonClass: `${a.from600} ${b.to700}`,
    accentClass: a.text,
    cellClass: a.bg50,
  };
}
