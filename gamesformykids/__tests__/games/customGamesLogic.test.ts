import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { LEVELS as ARITHMETIC_LEVELS, generateQuestion as arithmeticQuestion } from '@/app/games/arithmetic/data/questions';
import { useEmojiMathStore, levelForScore, TIME_PER_Q } from '@/app/games/emoji-math/emojiMathStore';
import { useMathRaceStore, DIFFICULTY_TIME } from '@/app/games/math-race/mathRaceStore';
import { makeBubbles, bubbleCount, betterBest, MAX_BUBBLES } from '@/app/games/number-bubbles/numberBubblesStore';
import { useNumberMergeStore, RADIUS_FOR_VALUE, type Ball } from '@/app/games/number-merge/numberMergeStore';
import { stepPhysics } from '@/app/games/number-merge/numberMergePhysics';
import { solvedScore, MAX_HINTS } from '@/app/games/sudoku/sudokuStore';
import { LEVELS as ROBOT_LEVELS } from '@/app/games/robot-coder/components/LevelData';
import { wheelFontSize } from '@/app/games/spinner/spinnerMath';
import { secondsLeft, customSeconds } from '@/app/games/timer/useTimer';
import { splitIntoTeams, teamsAnnouncement } from '@/app/games/team-picker/useTeamPicker';
import { ITEMS_FOR_SHELF, CUSTOMERS, quantityPhrase, orderSpeech } from '@/app/games/market-game/marketData';
import { useMarketStore } from '@/app/games/market-game/marketStore';
import { getDims } from '@/app/games/tzedakah/tzedakahStore';
import { useGameDifficulty } from '@/lib/stores/gameDifficultyStore';

const item = (id: string) => ITEMS_FOR_SHELF.find((i) => i.id === id)!;

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  useGameDifficulty.setState({ difficulty: 'medium' });
});

describe('arithmetic', () => {
  it('"חיסור מתקדם" asks only subtraction questions', () => {
    const level = ARITHMETIC_LEVELS.find((l) => l.label === 'חיסור מתקדם')!;
    for (let i = 0; i < 200; i++) expect(arithmeticQuestion(level).op).toBe('-');
  });
});

describe('emoji-math', () => {
  it('levels up every 50 points even when a 20-point answer jumps over the multiple of 50', () => {
    expect(levelForScore(40, 1)).toBe(1);
    expect(levelForScore(60, 1)).toBe(2); // 40 → 60 skipped 50: the old `% 50` check stayed on 1
    expect(levelForScore(110, 2)).toBe(3);
    expect(levelForScore(10, 3)).toBe(3); // never goes back down
  });

  it('ends the streak when a question times out', () => {
    vi.useFakeTimers();
    vi.stubGlobal('window', {}); // the countdown only runs in a browser
    const store = useEmojiMathStore;
    store.getState().startGame();
    store.setState({ streak: 4 });

    vi.advanceTimersByTime(TIME_PER_Q * 1000); // time runs out
    expect(store.getState().feedback).toBe('wrong');
    vi.advanceTimersByTime(900); // feedback delay → next question

    expect(store.getState().feedback).toBeNull();
    expect(store.getState().streak).toBe(0);
    store.getState().abandonGame();
  });
});

describe('math-race', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => useMathRaceStore.getState().abandonGame());

  it.each(['easy', 'medium', 'hard'] as const)('keeps the full game length for the time bar on %s', (difficulty) => {
    useGameDifficulty.setState({ difficulty });
    useMathRaceStore.getState().startGame();
    const { timeLeft, totalTime } = useMathRaceStore.getState();
    expect(totalTime).toBe(DIFFICULTY_TIME[difficulty]);
    expect(timeLeft / totalTime).toBe(1); // the bar used to start at 150% on easy and 67% on hard
  });

  it('moves to the next question by itself after the feedback, once', () => {
    useMathRaceStore.getState().startGame();
    const first = useMathRaceStore.getState().q;
    useMathRaceStore.getState().tap(first.answer);
    expect(useMathRaceStore.getState().feedback).toBe('correct');

    vi.advanceTimersByTime(500);
    expect(useMathRaceStore.getState().feedback).toBeNull();
    expect(useMathRaceStore.getState().q).not.toBe(first);
  });

  it('shows the right answer longer after a wrong tap', () => {
    useMathRaceStore.getState().startGame();
    useMathRaceStore.getState().tap(useMathRaceStore.getState().q.answer + 999);
    vi.advanceTimersByTime(500);
    expect(useMathRaceStore.getState().feedback).toBe('wrong');
    vi.advanceTimersByTime(500);
    expect(useMathRaceStore.getState().feedback).toBeNull();
  });

  it('stops the countdown and the pending advance when the player leaves', () => {
    useMathRaceStore.getState().startGame();
    useMathRaceStore.getState().tap(useMathRaceStore.getState().q.answer);
    useMathRaceStore.getState().abandonGame();

    vi.advanceTimersByTime(120_000);
    const s = useMathRaceStore.getState();
    expect(s.phase).toBe('menu'); // not 'dead' — the race did not finish on its own in the background
    expect(s.feedback).toBeNull();
  });
});

describe('number-bubbles', () => {
  it('never lets one bubble cover another: every bubble sits in its own grid cell', () => {
    // 5 × 7 cells; with a ±10% jitter two bubbles are always at least 80% of a cell apart on one axis.
    for (let round = 0; round < 200; round++) {
      const bubbles = makeBubbles(MAX_BUBBLES, 0);
      for (let i = 0; i < bubbles.length; i++) {
        for (let j = i + 1; j < bubbles.length; j++) {
          const dxCells = Math.abs(bubbles[i]!.x - bubbles[j]!.x) / (100 / 5);
          const dyCells = Math.abs(bubbles[i]!.y - bubbles[j]!.y) / (100 / 7);
          expect(Math.max(dxCells, dyCells)).toBeGreaterThanOrEqual(0.8 - 1e-9);
        }
      }
    }
  });

  it('numbers the bubbles 1..count and keeps them inside the play area', () => {
    const bubbles = makeBubbles(bubbleCount(1), 10);
    expect(bubbles.map((b) => b.num)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(bubbles.every((b) => b.x > 0 && b.x < 100 && b.y > 0 && b.y < 100)).toBe(true);
  });

  it('stops adding bubbles once the grid is full', () => {
    expect(bubbleCount(1)).toBe(8);
    expect(bubbleCount(50)).toBe(MAX_BUBBLES);
  });

  it('keeps the best result: a higher level wins, then a faster time', () => {
    const best = { level: 5, time: 20 };
    expect(betterBest(best, 1, 3)).toBe(best); // an easy level 1 used to replace a level-5 record
    expect(betterBest(best, 5, 25)).toBe(best);
    expect(betterBest(best, 5, 18)).toEqual({ level: 5, time: 18 });
    expect(betterBest(best, 6, 40)).toEqual({ level: 6, time: 40 });
    expect(betterBest(null, 1, 9)).toEqual({ level: 1, time: 9 });
  });
});

describe('number-merge', () => {
  function ball(id: number, x: number, value: number): Ball {
    return { id, x, y: 300, vx: 0, vy: 0, value, radius: RADIUS_FOR_VALUE(value), merging: false, merged: false, age: 100 };
  }

  it.each([[6, 12], [8, 16], [10, 20]])('two %is merge into their real sum %i (not a capped 10)', (v, sum) => {
    useNumberMergeStore.getState().startGame('easy');
    const { balls, merges } = stepPhysics([ball(1, 100, v), ball(2, 100 + RADIUS_FOR_VALUE(v), v)]);
    expect(merges.map((m) => m.value)).toEqual([sum]);
    expect(balls[0]!.value).toBe(sum);
    // The announcement says "half + half = value", which is now always the real equation.
    expect(merges[0]!.value / 2).toBe(v);
  });

  it('keeps big sums the size of a 10 so they still fit the board', () => {
    expect(RADIUS_FOR_VALUE(12)).toBe(RADIUS_FOR_VALUE(10));
    expect(RADIUS_FOR_VALUE(40)).toBe(RADIUS_FOR_VALUE(10));
    expect(RADIUS_FOR_VALUE(4)).toBeLessThan(RADIUS_FOR_VALUE(10));
  });
});

describe('sudoku', () => {
  it('scores a solved puzzle by the cells the child filled in', () => {
    const given = [
      [true, false, false],
      [false, true, false],
    ];
    expect(solvedScore(given, MAX_HINTS)).toBe(4);
    expect(solvedScore(given, MAX_HINTS - 2)).toBe(2);
    expect(solvedScore([[true]], 0)).toBe(0);
  });
});

describe('robot-coder', () => {
  it.each(ROBOT_LEVELS.map((l) => [l.id, l] as const))('level %i speaks the same word it shows', (_id, level) => {
    const stripped = level.targetWordNikud.replace(/[\u0591-\u05C7]/g, '');
    expect(stripped).toBe(level.targetWord);
    expect(level.targetWordNikud).not.toBe(level.targetWord);
  });
});

describe('spinner', () => {
  it('keeps single letters readable on the 22-letter wheel', () => {
    const letters = 'אבגדהוזחטיכלמנסעפצקרשת'.split('');
    expect(wheelFontSize(letters)).toBeGreaterThanOrEqual(16);
  });

  it('still shrinks long labels on a crowded wheel', () => {
    expect(wheelFontSize(Array.from({ length: 20 }, (_, i) => `שם ארוך ${i}`))).toBe(10);
    expect(wheelFontSize(['כן', 'לא'])).toBe(18);
  });
});

describe('timer', () => {
  it('rounds the time left up to whole seconds', () => {
    expect(secondsLeft(60_000)).toBe(60);
    expect(secondsLeft(59_001)).toBe(60);
    expect(secondsLeft(59_000)).toBe(59);
    expect(secondsLeft(1)).toBe(1);
    expect(secondsLeft(0)).toBe(0);
    expect(secondsLeft(-500)).toBe(0);
  });

  it('clamps the custom minutes / seconds and ignores junk', () => {
    expect(customSeconds('2', '30')).toBe(150);
    expect(customSeconds('', '45')).toBe(45);
    expect(customSeconds('500', '0')).toBe(99 * 60);
    expect(customSeconds('1', '99')).toBe(60 + 59);
    expect(customSeconds('-3', '20')).toBe(20);
    expect(customSeconds('abc', '')).toBe(0);
  });
});

describe('team-picker', () => {
  it('splits fairly: team sizes differ by at most one and nobody is lost', () => {
    const names = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז'];
    const teams = splitIntoTeams(names, 3);
    const sizes = teams.map((t) => t.length);
    expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThanOrEqual(1);
    expect(teams.flat().sort()).toEqual([...names].sort());
  });

  it('announces every team in one sentence', () => {
    expect(teamsAnnouncement([['דן', 'מיה'], ['רועי']])).toBe('קְבוּצָה 1: דן, מיה. קְבוּצָה 2: רועי');
  });
});

describe('market-game', () => {
  it('says the number before a plural noun, agreeing with the noun', () => {
    expect(quantityPhrase(item('apple'), 1)).toBe('תַּפּוּחַ אֶחָד');
    expect(quantityPhrase(item('banana'), 1)).toBe('בָּנָנָה אַחַת');
    expect(quantityPhrase(item('apple'), 2)).toBe('שְׁנֵי תַּפּוּחִים');
    expect(quantityPhrase(item('banana'), 2)).toBe('שְׁתֵּי בָּנָנוֹת');
    expect(quantityPhrase(item('orange'), 5)).toBe('חֲמִשָּׁה תַּפּוּזִים');
    expect(quantityPhrase(item('tomato'), 5)).toBe('חָמֵשׁ עַגְבָנִיּוֹת');
    expect(quantityPhrase(item('carrot'), 12)).toBe('שְׁנֵים עָשָׂר גְּזָרִים');
    expect(quantityPhrase(item('banana'), 20)).toBe('עֶשְׂרִים בָּנָנוֹת');
  });

  it('has a spoken number for every count the game can ask for', () => {
    for (const shelfItem of ITEMS_FOR_SHELF) {
      for (let n = 1; n <= 20; n++) expect(quantityPhrase(shelfItem, n)).not.toMatch(/\d/);
    }
  });

  it('uses the customer\'s gender in the order', () => {
    const order = { item: item('lemon'), count: 3 };
    expect(orderSpeech({ name: 'מיה', female: true, order })).toBe('מיה אוֹמֶרֶת: אֲנִי רוֹצָה שְׁלוֹשָׁה לִימוֹנִים!');
    expect(orderSpeech({ name: 'נועם', female: false, order })).toBe('נֹעַם אוֹמֵר: אֲנִי רוֹצֶה שְׁלוֹשָׁה לִימוֹנִים!');
  });

  it('pairs girls\' names with girl emoji', () => {
    expect(CUSTOMERS.find((c) => c.emoji === '👧')!.female).toBe(true);
    expect(CUSTOMERS.find((c) => c.emoji === '👦')!.female).toBe(false);
  });

  describe('store', () => {
    const store = useMarketStore;
    const order = () => store.getState().customer!.order;

    beforeEach(() => store.getState().startGame('easy'));

    it('counts a sale with extra, unordered items as wrong', () => {
      const { item: wanted, count } = order();
      for (let i = 0; i < count; i++) store.getState().addToCart(wanted.id);
      const other = ITEMS_FOR_SHELF.find((i) => i.id !== wanted.id)!;
      store.getState().addToCart(other.id);
      store.getState().confirmSale();
      expect(store.getState().feedback).toBe('wrong');
      expect(store.getState().score).toBe(0);
    });

    it('counts exactly the ordered items as right', () => {
      const { item: wanted, count } = order();
      for (let i = 0; i < count; i++) store.getState().addToCart(wanted.id);
      store.getState().confirmSale();
      expect(store.getState().feedback).toBe('correct');
      expect(store.getState().score).toBe(1);
    });

    it('"נקה הכל" empties the cart', () => {
      store.getState().addToCart(order().item.id);
      store.getState().clearCart();
      expect(store.getState().cart).toEqual({});
    });

    it('does not let the clock run out a customer while the sale feedback is showing', () => {
      store.getState().addToCart(order().item.id);
      store.setState({ customer: { ...store.getState().customer!, timeLeft: 1 } });
      store.getState().confirmSale();

      store.getState().tickTimer(); // time would be up now
      expect(store.getState().customersServed).toBe(0);
      store.getState().advanceCustomer(); // the feedback delay ends
      expect(store.getState().customersServed).toBe(1); // one customer done, not two
      expect(store.getState().confirming).toBe(false);
    });
  });
});

describe('tzedakah', () => {
  it.each([320, 360, 375, 414])('fits the play field on a %ipx phone', (width) => {
    const { gameWidth, isMobile } = getDims(width);
    expect(isMobile).toBe(true);
    // gameWidth is inside the 8px border; the page has 16px padding on each side.
    expect(gameWidth + 2 * 8 + 2 * 16).toBeLessThanOrEqual(width);
  });

  it('keeps the full-size field on desktop', () => {
    expect(getDims(1280)).toMatchObject({ isMobile: false, gameWidth: 800, gameHeight: 600 });
  });
});
