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
