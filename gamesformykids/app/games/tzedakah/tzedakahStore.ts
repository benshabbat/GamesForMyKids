import { makeStore } from '@/lib/stores/createStore';

// ── Types ──────────────────────────────────────────────────────────────────

export interface Coin {
  id:       number;
  x:        number;
  y:        number;
  speed:    number;
  rotation: number;
}

/** Screens up to this width get the small (phone) play field. */
const MOBILE_MAX_WIDTH = 768;
/** Page padding (2 × 16px) plus the play field's white border (2 × 8px). */
const FIELD_CHROME_PX = 48;
const MOBILE_FIELD_WIDTH = 350;
const DESKTOP_FIELD_WIDTH = 800;

/**
 * Play-field size for a viewport `viewportWidth` px wide. gameWidth/gameHeight are the inner size
 * (inside the border) — the coordinates coins and the basket move in. The field shrinks to fit
 * the screen: a fixed 350px field ran off a 320–375px phone (and 800px off a small tablet).
 */
export function getDims(viewportWidth: number) {
  const isMobile = viewportWidth <= MOBILE_MAX_WIDTH;
  return {
    isMobile,
    gameWidth:    Math.min(isMobile ? MOBILE_FIELD_WIDTH : DESKTOP_FIELD_WIDTH, viewportWidth - FIELD_CHROME_PX),
    gameHeight:   isMobile ? 450 : 600,
    basketWidth:  isMobile ? 80  : 120,
    basketHeight: isMobile ? 50  : 70,
  };
}

// ── Store ──────────────────────────────────────────────────────────────────

interface TzedakahState {
  coins:          Coin[];
  score:          number;
  gameStarted:    boolean;
  basketX:        number;
  gameTime:       number;
  collectedCoins: number;
  isMobile:       boolean;
  gameWidth:      number;
  gameHeight:     number;
  basketWidth:    number;
  basketHeight:   number;
  nextCoinId:     number;
}

interface TzedakahActions {
  startGame:   () => void;
  moveBasket:  (rawX: number) => void;
  stepBasket:  (dir: -1 | 1) => void;
  setViewportWidth: (width: number) => void;
  tickCoins:   () => void;
  spawnCoin:   () => void;
  timerTick:   () => void;
}

const INITIAL: TzedakahState = {
  coins: [], score: 0, gameStarted: false, basketX: 340, gameTime: 60,
  collectedCoins: 0, ...getDims(1024), nextCoinId: 0,
};

export const useTzedakahStore = makeStore<TzedakahState & TzedakahActions>(
  'TzedakahStore',
  (set, get) => ({
    ...INITIAL,

    setViewportWidth: (width: number) => {
      const dims = getDims(width);
      const basketX = Math.max(0, Math.min(dims.gameWidth - dims.basketWidth, get().basketX));
      set({ ...dims, basketX }, false, 'tzedakah/resize');
    },

    moveBasket: (rawX: number) => {
      const { gameStarted, gameWidth, basketWidth } = get();
      if (!gameStarted) return;
      set({ basketX: Math.max(0, Math.min(gameWidth - basketWidth, rawX)) }, false, 'tzedakah/moveBasket');
    },

    stepBasket: (dir: -1 | 1) => {
      const { gameStarted, basketX, gameWidth, basketWidth } = get();
      if (!gameStarted) return;
      set({ basketX: Math.max(0, Math.min(gameWidth - basketWidth, basketX + dir * 20)) }, false, 'tzedakah/stepBasket');
    },

    startGame: () => {
      const { gameWidth, basketWidth } = get();
      set({
        coins: [], score: 0, gameStarted: true, gameTime: 60, collectedCoins: 0,
        basketX: (gameWidth - basketWidth) / 2, nextCoinId: 0,
      }, false, 'tzedakah/start');
    },

    tickCoins: () => {
      const { isMobile, coins, basketX, gameHeight, basketWidth, basketHeight, score, collectedCoins } = get();
      const coinSize = isMobile ? 32 : 48;
      let s = score, c = collectedCoins;
      const updated = coins
        .map(coin => ({ ...coin, y: coin.y + coin.speed, rotation: coin.rotation + 5 }))
        .filter(coin => {
          if (
            coin.y + coinSize >= gameHeight - basketHeight &&
            coin.y + coinSize <= gameHeight    &&
            coin.x + coinSize >= basketX       &&
            coin.x            <= basketX + basketWidth
          ) { s += 10; c += 1; return false; }
          return coin.y < gameHeight + coinSize;
        });
      set({ coins: updated, score: s, collectedCoins: c }, false, 'tzedakah/tick');
    },

    spawnCoin: () => {
      const { isMobile, gameWidth, coins, nextCoinId } = get();
      const coinSize = isMobile ? 32 : 48;
      set({
        coins: [...coins, {
          id: nextCoinId, x: Math.random() * (gameWidth - coinSize),
          y: -coinSize, speed: 2 + Math.random() * 3, rotation: 0,
        }],
        nextCoinId: nextCoinId + 1,
      }, false, 'tzedakah/spawn');
    },

    timerTick: () => {
      const t = get().gameTime;
      if (t <= 1) { set({ gameTime: 0, gameStarted: false }, false, 'tzedakah/end'); }
      else        { set({ gameTime: t - 1 }, false, 'tzedakah/timerTick'); }
    },
  }),
);
