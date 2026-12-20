// `one` / `many` are the counted noun (with a unit for things you cannot count,
// e.g. "כף שמן"), and `fem` is that noun's gender — Hebrew numbers agree with it
// ("שתי ביצים", "שני מלפפונים"). The old masculine-only number words produced
// "שניים עגבניות", "שלושה ביצים", "3 גבינה".
export interface Ingredient { name: string; emoji: string; label: string; one: string; many: string; fem: boolean; }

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

export interface RecipeStep { ingredient: string; count: number; }

export interface Recipe { name: string; emoji: string; color: string; steps: RecipeStep[]; }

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
