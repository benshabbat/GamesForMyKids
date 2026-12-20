export type SceneObject = {
  id: string;
  emoji: string;
  label: string;
  category: string;
  x: number; // % from left
  y: number; // % from top
};

export type ScenePrompt = {
  text: string;
  category: string;
  count: number;
};

export type Scene = {
  id: string;
  title: string;
  emoji: string;
  bg: string;
  objects: SceneObject[];
  prompts: ScenePrompt[];
};

export const SCENES: Scene[] = [
  {
    id: 'kitchen',
    title: 'המטבח',
    emoji: '🍳',
    bg: 'from-orange-100 to-yellow-100',
    objects: [
      { id: 'saucepan',       emoji: '🍲', label: 'סִיר',          category: 'כלי בישול',  x: 19, y: 36 },
      { id: 'pan',            emoji: '🥘', label: 'מַחֲבַת',         category: 'כלי בישול',  x: 33, y: 53 },
      { id: 'ladle',          emoji: '🥄', label: 'כַּף',           category: 'כלי בישול',  x: 59, y: 53 },
      { id: 'bowl',           emoji: '🥣', label: 'קְעָרָה',         category: 'כלי בישול',  x: 14, y: 58 },
      { id: 'apple',          emoji: '🍎', label: 'תַּפּוּחַ',         category: 'פירות',      x: 78, y: 20 },
      { id: 'banana',         emoji: '🍌', label: 'בָּנָנָה',         category: 'פירות',      x: 91, y: 29 },
      { id: 'grapes',         emoji: '🍇', label: 'עֲנָבִים',        category: 'פירות',      x: 65, y: 12 },
      { id: 'strawberry',     emoji: '🍓', label: 'תּוּת',          category: 'פירות',      x: 47, y: 12 },
      { id: 'carrot',         emoji: '🥕', label: 'גֶּזֶר',          category: 'ירקות',      x: 81, y: 46 },
      { id: 'tomato',         emoji: '🍅', label: 'עַגְבָנִיָּה',      category: 'ירקות',      x: 69, y: 37 },
      { id: 'cucumber',       emoji: '🥒', label: 'מְלָפְפוֹן',       category: 'ירקות',      x: 92, y: 61 },
      { id: 'onion',          emoji: '🧅', label: 'בָּצָל',          category: 'ירקות',      x: 21, y: 12 },
      { id: 'bread',          emoji: '🍞', label: 'לֶחֶם',          category: 'מזון',       x: 56, y: 29 },
      { id: 'egg',            emoji: '🥚', label: 'בֵּיצָה',         category: 'מזון',       x: 34, y: 20 },
      { id: 'cheese',         emoji: '🧀', label: 'גְּבִינָה',        category: 'מזון',       x: 43, y: 38 },
      { id: 'milk',           emoji: '🥛', label: 'חָלָב',          category: 'מזון',       x: 8, y: 17 },
      { id: 'cup',            emoji: '☕', label: 'כּוֹס',          category: 'כלי שתייה',  x: 62, y: 77 },
      { id: 'kettle',         emoji: '🫖', label: 'קוּמְקוּם',       category: 'כלי שתייה',  x: 75, y: 68 },
      { id: 'jug',            emoji: '🧃', label: 'מִיץ',          category: 'כלי שתייה',  x: 86, y: 82 },
      { id: 'bottle',         emoji: '🍶', label: 'בַּקְבּוּק',        category: 'כלי שתייה',  x: 49, y: 70 },
      { id: 'fork',           emoji: '🍴', label: 'מַזְלֵג',         category: 'כלי אכילה',  x: 38, y: 84 },
      { id: 'knife',          emoji: '🔪', label: 'סַכִּין',         category: 'כלי אכילה',  x: 26, y: 74 },
    ],
    prompts: [
      { text: 'מְצָא 4 כְּלֵי בִּשּׁוּל', category: 'כלי בישול', count: 4 },
      { text: 'מְצָא 4 פֵּירוֹת', category: 'פירות', count: 4 },
      { text: 'מְצָא 4 יְרָקוֹת', category: 'ירקות', count: 4 },
    ],
  },
  {
    id: 'market',
    title: 'השוק',
    emoji: '🏪',
    bg: 'from-green-100 to-emerald-100',
    objects: [
      { id: 'm-apple',     emoji: '🍎', label: 'תַּפּוּחַ',      category: 'פירות',    x: 9, y: 18 },
      { id: 'm-banana',    emoji: '🍌', label: 'בָּנָנָה',      category: 'פירות',    x: 20, y: 30 },
      { id: 'm-grapes',    emoji: '🍇', label: 'עֲנָבִים',     category: 'פירות',    x: 8,  y: 43 },
      { id: 'm-orange',    emoji: '🍊', label: 'תַּפּוּז',      category: 'פירות',    x: 20, y: 54 },
      { id: 'm-watermelon',emoji: '🍉', label: 'אֲבַטִּיחַ',     category: 'פירות',    x: 29, y: 12 },
      { id: 'm-carrot',    emoji: '🥕', label: 'גֶּזֶר',       category: 'ירקות',    x: 40, y: 26 },
      { id: 'm-tomato',    emoji: '🍅', label: 'עַגְבָנִיָּה',   category: 'ירקות',    x: 55, y: 44 },
      { id: 'm-cucumber',  emoji: '🥒', label: 'מְלָפְפוֹן',    category: 'ירקות',    x: 41, y: 50 },
      { id: 'm-lettuce',   emoji: '🥬', label: 'חַסָּה',       category: 'ירקות',    x: 51, y: 12 },
      { id: 'm-pepper',    emoji: '🫑', label: 'פִּלְפֵּל',      category: 'ירקות',    x: 63, y: 24 },
      { id: 'm-bread',     emoji: '🍞', label: 'לֶחֶם',       category: 'מאפים',   x: 75, y: 12 },
      { id: 'm-cake',      emoji: '🎂', label: 'עוּגָה',      category: 'מאפים',   x: 83, y: 31 },
      { id: 'm-cookie',    emoji: '🍪', label: 'עוּגִיָּה',    category: 'מאפים',   x: 92, y: 12 },
      { id: 'm-pretzel',   emoji: '🥨', label: 'בֵּייגֶלֶה',     category: 'מאפים',   x: 72, y: 43 },
      { id: 'm-fish',      emoji: '🐟', label: 'דָּג',        category: 'בעלי חיים', x: 10, y: 71 },
      { id: 'm-chicken',   emoji: '🐔', label: 'תַּרְנְגֹלֶת',     category: 'בעלי חיים', x: 31, y: 67 },
      { id: 'm-cat',       emoji: '🐱', label: 'חָתוּל',      category: 'בעלי חיים', x: 45, y: 73 },
      { id: 'm-dog',       emoji: '🐶', label: 'כֶּלֶב',       category: 'בעלי חיים', x: 58, y: 68 },
      { id: 'm-bag',       emoji: '👜', label: 'תִּיק',       category: 'חפצים',   x: 71, y: 67 },
      { id: 'm-scale',     emoji: '⚖️', label: 'מֹאזְנַיִם',   category: 'חפצים',   x: 83, y: 55 },
      { id: 'm-money',     emoji: '💰', label: 'כֶּסֶף',       category: 'חפצים',   x: 92, y: 74 },
      { id: 'm-basket',    emoji: '🧺', label: 'סַל',        category: 'חפצים',   x: 22, y: 84 },
    ],
    prompts: [
      { text: 'מְצָא 5 פֵּירוֹת', category: 'פירות', count: 5 },
      { text: 'מְצָא 5 יְרָקוֹת', category: 'ירקות', count: 5 },
      { text: 'מְצָא 4 מַאֲפִים', category: 'מאפים', count: 4 },
    ],
  },
  {
    id: 'playground',
    title: 'הגן',
    emoji: '🌳',
    bg: 'from-sky-100 to-blue-100',
    objects: [
      { id: 'p-ball',     emoji: '⚽', label: 'כַּדּוּר',       category: 'משחקים',    x: 22, y: 20 },
      { id: 'p-hoop',     emoji: '⭕', label: 'חִשּׁוּק',      category: 'משחקים',    x: 37, y: 16 },
      { id: 'p-rope',     emoji: '🪢', label: 'חֶבֶל קְפִיצָה',  category: 'משחקים',    x: 55, y: 35 },
      { id: 'p-kite',     emoji: '🪁', label: 'עֲפִיפוֹן',     category: 'משחקים',    x: 76, y: 22 },
      { id: 'p-toy',      emoji: '🧸', label: 'דֻּבִּי',       category: 'משחקים',    x: 87, y: 36 },
      { id: 'p-bike',     emoji: '🚲', label: 'אוֹפַנַּיִם',    category: 'משחקים',    x: 12, y: 64 },
      { id: 'p-tree',     emoji: '🌳', label: 'עֵץ',         category: 'טבע',       x: 8,  y: 20 },
      { id: 'p-flower',   emoji: '🌸', label: 'פֶּרַח',        category: 'טבע',       x: 30, y: 63 },
      { id: 'p-grass',    emoji: '🌿', label: 'דֶּשֶׁא',        category: 'טבע',       x: 46, y: 79 },
      { id: 'p-sun',      emoji: '☀️', label: 'שֶׁמֶשׁ',        category: 'טבע',       x: 89, y: 12 },
      { id: 'p-cloud',    emoji: '☁️', label: 'עָנָן',        category: 'טבע',       x: 63, y: 12 },
      { id: 'p-bush',     emoji: '🌵', label: 'קַקְטוּס',      category: 'טבע',       x: 57, y: 59 },
      { id: 'p-bird',     emoji: '🐦', label: 'צִפּוֹר',      category: 'בעלי חיים', x: 50, y: 12 },
      { id: 'p-dog',      emoji: '🐕', label: 'כֶּלֶב',        category: 'בעלי חיים', x: 23, y: 84 },
      { id: 'p-cat',      emoji: '🐈', label: 'חָתוּל',       category: 'בעלי חיים', x: 44, y: 55 },
      { id: 'p-butterfly',emoji: '🦋', label: 'פַּרְפַּר',       category: 'בעלי חיים', x: 69, y: 43 },
      { id: 'p-bench',    emoji: '🪑', label: 'סַפְסָל',       category: 'ריהוט',    x: 80, y: 56 },
      { id: 'p-swing',    emoji: '🎠', label: 'קָרוּסֶלָה',     category: 'ריהוט',    x: 34, y: 40 },
      { id: 'p-sandbox',  emoji: '🏖️', label: 'אַרְגַּז חוֹל',  category: 'ריהוט',    x: 66, y: 78 },
      { id: 'p-fountain', emoji: '⛲', label: 'מִזְרָקָה',      category: 'ריהוט',    x: 19, y: 43 },
      { id: 'p-ice-cream',emoji: '🍦', label: 'גְּלִידָה',      category: 'אוכל',     x: 92, y: 70 },
      { id: 'p-snack',    emoji: '🧆', label: 'פָלָאפֶל',      category: 'אוכל',     x: 79, y: 80 },
    ],
    prompts: [
      { text: 'מְצָא 6 מִשְׂחָקִים', category: 'משחקים', count: 6 },
      { text: 'מְצָא 4 בַּעֲלֵי חַיִּים', category: 'בעלי חיים', count: 4 },
      { text: 'מְצָא 6 דִּבְרֵי טֶבַע', category: 'טבע', count: 6 },
    ],
  },
];
