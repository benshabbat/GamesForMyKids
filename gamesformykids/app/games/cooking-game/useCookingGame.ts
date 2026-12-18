'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import { speakHebrew, cancelSpeech } from '@/lib/utils/speech/speaker';
import { shuffle } from '@/lib/utils/game/cardUtils';
import { getRandomItem } from '@/lib/utils';

// `one` / `many` are the counted noun (with a unit for things you cannot count,
// e.g. "כף שמן"), and `fem` is that noun's gender — Hebrew numbers agree with it
// ("שתי ביצים", "שני מלפפונים"). The old masculine-only number words produced
// "שניים עגבניות", "שלושה ביצים", "3 גבינה".
interface Ingredient { name: string; emoji: string; label: string; one: string; many: string; fem: boolean; }

export const INGREDIENTS: Record<string, Ingredient> = {
  egg:       { name: 'egg',       emoji: '🥚', label: 'ביצה',         one: 'ביצה',         many: 'ביצים',         fem: true },
  tomato:    { name: 'tomato',    emoji: '🍅', label: 'עגבנייה',      one: 'עגבנייה',      many: 'עגבניות',       fem: true },
  cheese:    { name: 'cheese',    emoji: '🧀', label: 'גבינה',        one: 'פרוסת גבינה',  many: 'פרוסות גבינה',  fem: true },
  flour:     { name: 'flour',     emoji: '🌾', label: 'קמח',          one: 'כוס קמח',      many: 'כוסות קמח',     fem: true },
  chocolate: { name: 'chocolate', emoji: '🍫', label: 'שוקולד',       one: 'קוביית שוקולד', many: 'קוביות שוקולד', fem: true },
  butter:    { name: 'butter',    emoji: '🧈', label: 'חמאה',         one: 'כף חמאה',      many: 'כפות חמאה',     fem: true },
  cucumber:  { name: 'cucumber',  emoji: '🥒', label: 'מלפפון',       one: 'מלפפון',       many: 'מלפפונים',      fem: false },
  onion:     { name: 'onion',     emoji: '🧅', label: 'בצל',          one: 'בצל',          many: 'בצלים',         fem: false },
  pepper:    { name: 'pepper',    emoji: '🫑', label: 'פלפל',         one: 'פלפל',         many: 'פלפלים',        fem: false },
  oil:       { name: 'oil',       emoji: '🫒', label: 'שמן',          one: 'כף שמן',       many: 'כפות שמן',      fem: true },
  bread:     { name: 'bread',     emoji: '🍞', label: 'לחם',          one: 'פרוסת לחם',    many: 'פרוסות לחם',    fem: true },
  lettuce:   { name: 'lettuce',   emoji: '🥬', label: 'חסה',          one: 'עלה חסה',      many: 'עלי חסה',       fem: false },
  milk:      { name: 'milk',      emoji: '🥛', label: 'חלב',          one: 'כוס חלב',      many: 'כוסות חלב',     fem: true },
  dough:     { name: 'dough',     emoji: '🫓', label: 'בצק',          one: 'כדור בצק',     many: 'כדורי בצק',     fem: false },
  sauce:     { name: 'sauce',     emoji: '🥫', label: 'רוטב עגבניות', one: 'כף רוטב',      many: 'כפות רוטב',     fem: true },
  sugar:     { name: 'sugar',     emoji: '🍬', label: 'סוכר',         one: 'כף סוכר',      many: 'כפות סוכר',     fem: true },
};

interface RecipeStep { ingredient: string; count: number; }

interface Recipe { name: string; emoji: string; color: string; steps: RecipeStep[]; }

export const RECIPES: Recipe[] = [
  { name: 'פיצה', emoji: '🍕', color: '#ef4444',
    steps: [{ ingredient: 'dough', count: 1 }, { ingredient: 'sauce', count: 2 }, { ingredient: 'cheese', count: 3 }, { ingredient: 'tomato', count: 2 }] },
  { name: 'עוגת שוקולד', emoji: '🎂', color: '#92400e',
    steps: [{ ingredient: 'flour', count: 2 }, { ingredient: 'sugar', count: 2 }, { ingredient: 'egg', count: 3 }, { ingredient: 'chocolate', count: 2 }, { ingredient: 'butter', count: 1 }] },
  { name: 'סלט ירקות', emoji: '🥗', color: '#16a34a',
    steps: [{ ingredient: 'tomato', count: 2 }, { ingredient: 'cucumber', count: 2 }, { ingredient: 'onion', count: 1 }, { ingredient: 'pepper', count: 1 }, { ingredient: 'oil', count: 2 }] },
  { name: 'שקשוקה', emoji: '🍳', color: '#d97706',
    steps: [{ ingredient: 'oil', count: 1 }, { ingredient: 'onion', count: 1 }, { ingredient: 'tomato', count: 3 }, { ingredient: 'pepper', count: 1 }, { ingredient: 'egg', count: 2 }] },
  { name: 'לביבות', emoji: '🥞', color: '#f59e0b',
    steps: [{ ingredient: 'flour', count: 2 }, { ingredient: 'egg', count: 1 }, { ingredient: 'milk', count: 3 }, { ingredient: 'oil', count: 1 }] },
  { name: 'כריך', emoji: '🥪', color: '#65a30d',
    steps: [{ ingredient: 'bread', count: 2 }, { ingredient: 'cheese', count: 1 }, { ingredient: 'tomato', count: 2 }, { ingredient: 'lettuce', count: 1 }] },
];

/** The counted noun, singular or plural: "ביצה" / "ביצים", "כף שמן" / "כפות שמן". */
export function ingredientLabel(key: string, count: number): string {
  const ing = INGREDIENTS[key];
  if (!ing) return key;
  return count > 1 ? ing.many : ing.one;
}

/** Stand-alone number ("עוד שתיים!", "עוד שלושה!"). */
export function countWord(n: number, fem = false): string {
  const words = fem
    ? ['', 'אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש']
    : ['', 'אחד', 'שניים', 'שלושה', 'ארבעה', 'חמישה'];
  return words[n] ?? String(n);
}

/** Number + noun with gender agreement: "ביצה אחת", "שתי ביצים", "שני מלפפונים". */
export function amountPhrase(key: string, count: number): string {
  const ing = INGREDIENTS[key];
  if (!ing) return `${count} ${key}`;
  if (count === 1) return `${ing.one} ${ing.fem ? 'אחת' : 'אחד'}`;
  const before = ing.fem
    ? ['', 'אחת', 'שתי', 'שלוש', 'ארבע', 'חמש']
    : ['', 'אחד', 'שני', 'שלושה', 'ארבעה', 'חמישה'];
  return `${before[count] ?? count} ${ing.many}`;
}

// Speech only: TTS mispronounces bare Hebrew, but the displayed text stays plain
// (and pinned by tests), so the spoken phrases go through this word-level nikud map.
const SPEECH_NIKUD: Record<string, string> = {
  'ביצה': 'בֵּיצָה', 'ביצים': 'בֵּיצִים', 'עגבנייה': 'עַגְבָנִיָּה', 'עגבניות': 'עַגְבָנִיּוֹת',
  'פרוסת': 'פְּרוּסַת', 'פרוסות': 'פְּרוּסוֹת', 'גבינה': 'גְּבִינָה', 'כוס': 'כּוֹס', 'כוסות': 'כּוֹסוֹת',
  'קמח': 'קֶמַח', 'קוביית': 'קוּבִיַּת', 'קוביות': 'קוּבִיּוֹת', 'שוקולד': 'שׁוֹקוֹלָד', 'כף': 'כַּף',
  'כפות': 'כַּפּוֹת', 'חמאה': 'חֶמְאָה', 'מלפפון': 'מְלָפְפוֹן', 'מלפפונים': 'מְלָפְפוֹנִים',
  'בצל': 'בָּצָל', 'בצלים': 'בְּצָלִים', 'פלפל': 'פִּלְפֵּל', 'פלפלים': 'פִּלְפֵּלִים', 'שמן': 'שֶׁמֶן',
  'לחם': 'לֶחֶם', 'עלה': 'עָלֶה', 'עלי': 'עֲלֵי', 'חסה': 'חַסָּה', 'חלב': 'חָלָב', 'כדור': 'כַּדּוּר',
  'כדורי': 'כַּדּוּרֵי', 'בצק': 'בָּצֵק', 'רוטב': 'רֹטֶב', 'סוכר': 'סֻכָּר',
  'אחת': 'אַחַת', 'אחד': 'אֶחָד', 'שתיים': 'שְׁתַּיִם', 'שניים': 'שְׁנַיִם', 'שלושה': 'שְׁלוֹשָׁה',
  'ארבעה': 'אַרְבָּעָה', 'חמישה': 'חֲמִשָּׁה', 'שלוש': 'שָׁלוֹשׁ', 'ארבע': 'אַרְבַּע', 'חמש': 'חָמֵשׁ',
  'שתי': 'שְׁתֵּי', 'שני': 'שְׁנֵי',
  'פיצה': 'פִּיצָה', 'עוגת': 'עוּגַת', 'סלט': 'סָלָט', 'ירקות': 'יְרָקוֹת', 'שקשוקה': 'שַׁקְשׁוּקָה',
  'לביבות': 'לְבִיבוֹת', 'כריך': 'כָּרִיךְ',
};

/** Adds nikud to each known word of a spoken phrase; unknown words pass through. */
export function withNikud(text: string): string {
  return text.split(' ').map((w) => SPEECH_NIKUD[w] ?? w).join(' ');
}

const SHELF_SIZE = 6;
type Phase = 'menu' | 'cooking' | 'step-done' | 'recipe-done' | 'game-done';

export function useCookingGame() {
  const [phase, setPhase] = useState<Phase>('menu');
  const [recipeIdx, setRecipeIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [tapped, setTapped] = useState(0);
  const [shelf, setShelf] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState(false);
  const [score, setScore] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const speakTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Refs for stale-closure–free handleIngredientTap
  const phaseRef = useRef<Phase>('menu');
  const recipeIdxRef = useRef(0);
  const stepIdxRef = useRef(0);
  const tappedRef = useRef(0);

  // Keep refs in sync with state
  phaseRef.current    = phase;
  recipeIdxRef.current = recipeIdx;
  stepIdxRef.current  = stepIdx;
  tappedRef.current   = tapped;

  const buildShelf = useCallback((targetKey: string) => {
    const others = Object.keys(INGREDIENTS).filter(k => k !== targetKey);
    const distractors = shuffle(others).slice(0, SHELF_SIZE - 1);
    setShelf(shuffle([targetKey, ...distractors]));
  }, []);

  const beginStep = useCallback((rIdx: number, sIdx: number) => {
    const recipe = RECIPES[rIdx];
    if (!recipe) return;
    const step = recipe.steps[sIdx];
    if (!step) return;
    setTapped(0);
    buildShelf(step.ingredient);
    const amount = amountPhrase(step.ingredient, step.count);
    if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
    speakTimerRef.current = setTimeout(() => void speakHebrew(`הוֹסֵף ${withNikud(amount)}!`, { interrupt: true }), 200);
  }, [buildShelf]);

  const startGame = useCallback(() => {
    const order = Array.from({ length: RECIPES.length }, (_, i) => i);
    const idx = getRandomItem(order)!;
    setRecipeIdx(idx);
    setStepIdx(0);
    setTapped(0);
    setScore(0);
    setPhase('cooking');
    beginStep(idx, 0);
  }, [beginStep]);

  const handleIngredientTap = useCallback((key: string) => {
    if (phaseRef.current !== 'cooking') return;
    const rIdx = recipeIdxRef.current;
    const sIdx = stepIdxRef.current;
    const recipe = RECIPES[rIdx];
    if (!recipe) return;
    const step = recipe.steps[sIdx];
    if (!step) return;

    if (key !== step.ingredient) {
      setWrongFlash(true);
      void speakHebrew('לֹא נָכוֹן, נַסֵּה שׁוּב!', { interrupt: true });
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setWrongFlash(false), 600);
      return;
    }

    const newTapped = tappedRef.current + 1;
    setTapped(newTapped);
    tappedRef.current = newTapped;

    if (newTapped < step.count) {
      const remaining = step.count - newTapped;
      void speakHebrew(`עוֹד ${withNikud(countWord(remaining, INGREDIENTS[step.ingredient]?.fem))}!`, { interrupt: true });
      return;
    }

    void speakHebrew(`כֵּן! ${withNikud(amountPhrase(step.ingredient, step.count))}!`, { interrupt: true });
    setScore(s => s + 10 * step.count);
    setPhase('step-done');
    phaseRef.current = 'step-done';

    timerRef.current = setTimeout(() => {
      const nextStep = sIdx + 1;
      if (nextStep < recipe.steps.length) {
        setStepIdx(nextStep);
        stepIdxRef.current = nextStep;
        setPhase('cooking');
        phaseRef.current = 'cooking';
        beginStep(rIdx, nextStep);
      } else {
        setPhase('recipe-done');
        phaseRef.current = 'recipe-done';
        if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
        speakTimerRef.current = setTimeout(() => void speakHebrew(`הֵכַנְתָּ ${withNikud(recipe.name)}! מְעֻלֶּה!`, { interrupt: true }), 100);
      }
    }, 1200);
  }, [beginStep]);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (speakTimerRef.current) clearTimeout(speakTimerRef.current);
    cancelSpeech();
  }, []);

  return {
    phase, recipeIdx, stepIdx, tapped, shelf, wrongFlash, score,
    setRecipeIdx, setStepIdx, setPhase,
    startGame, beginStep, handleIngredientTap,
    recipe: RECIPES[recipeIdx] ?? null,
    step: RECIPES[recipeIdx]?.steps[stepIdx] ?? null,
    RECIPES, INGREDIENTS, ingredientLabel, countWord, amountPhrase,
  };
}
