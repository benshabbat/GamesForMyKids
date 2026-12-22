/** Class strings for each part of a menu screen. */
export interface MenuLook {
  /** Outer element (the background is added from `gradientClass` / `background`). */
  frame: string;
  /** Wrapper inside the frame: the white card. */
  card?: string;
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
  /** Every start screen: white card on the game's pastel gradient, pickers inside, home link. */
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
  /** The same card drawn over a canvas game's board. */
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
