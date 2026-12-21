import { countNoun } from '@/lib/utils/speech/hebrewCount';

interface Diff {
  index: number;
  altEmoji: string;
  hint: string;
}

interface Scene {
  name: string;
  emoji: string;
  bg: string;
  cols: number;
  items: string[];
  diffs: Diff[];
}

export const SCENES: Scene[] = [
  {
    name: 'חיות', emoji: '🐾', bg: 'from-green-100 to-emerald-200',
    cols: 5,
    items: [
      '🐶','🐱','🐭','🐹','🐰',
      '🦊','🐻','🐼','🐨','🐯',
      '🦁','🐮','🐷','🐸','🐵',
      '🐔','🐧','🐦','🐤','🦜',
    ],
    diffs: [
      { index: 2, altEmoji: '🐘', hint: 'העכבר השתנה' },
      { index: 7, altEmoji: '🦓', hint: 'הפנדה השתנתה' },
      { index: 11, altEmoji: '🦙', hint: 'הפרה השתנתה' },
      { index: 16, altEmoji: '🦚', hint: 'הפינגווין השתנה' },
      { index: 18, altEmoji: '🦆', hint: 'האפרוח השתנה' },
    ],
  },
  {
    name: 'מטבח', emoji: '🍴', bg: 'from-orange-100 to-yellow-200',
    cols: 5,
    items: [
      '🍕','🍔','🌮','🌯','🥗',
      '🍱','🍛','🍲','🥘','🥣',
      '🥞','🧇','🥓','🥚','🍳',
      '🥩','🍗','🍖','🌽','🥦',
    ],
    diffs: [
      { index: 0, altEmoji: '🍰', hint: 'הפיצה השתנתה' },
      { index: 5, altEmoji: '🍣', hint: 'הקופסה השתנתה' },
      { index: 10, altEmoji: '🥐', hint: 'הלביבות השתנו' },
      { index: 15, altEmoji: '🧀', hint: 'הבשר השתנה' },
      { index: 18, altEmoji: '🥒', hint: 'התירס השתנה' },
    ],
  },
  {
    name: 'גן', emoji: '🌳', bg: 'from-lime-100 to-green-200',
    cols: 5,
    items: [
      '🌳','🌲','🌴','🌵','🌾',
      '🍀','🌿','🌱','🌸','🌺',
      '🌻','🌼','💐','🌷','🌹',
      '🏡','🚗','🚕','🐕','🐈',
    ],
    diffs: [
      { index: 1, altEmoji: '🍄', hint: 'העץ השתנה' },
      { index: 6, altEmoji: '🍁', hint: 'הצמח השתנה' },
      { index: 12, altEmoji: '🧺', hint: 'הזר השתנה' },
      { index: 17, altEmoji: '🚲', hint: 'המונית השתנתה' },
      { index: 19, altEmoji: '🐇', hint: 'החתול השתנה' },
    ],
  },
  {
    name: 'ים', emoji: '🌊', bg: 'from-blue-100 to-cyan-200',
    cols: 5,
    items: [
      '🐠','🐟','🐡','🦈','🐙',
      '🦑','🦐','🦞','🦀','🐚',
      '⚓','🐚','🐬','🐳','🐋',
      '🦭','🐊','🐢','🌊','💧',
    ],
    diffs: [
      { index: 0, altEmoji: '🐧', hint: 'הדג השתנה' },
      { index: 4, altEmoji: '🐌', hint: 'התמנון השתנה' },
      { index: 9, altEmoji: '⭐', hint: 'הצדפה השתנתה' },
      { index: 13, altEmoji: '🛶', hint: 'הלוויתן השתנה' },
      { index: 17, altEmoji: '🐸', hint: 'הצב השתנה' },
    ],
  },
  {
    name: 'שמים', emoji: '🌟', bg: 'from-indigo-100 to-purple-200',
    cols: 5,
    items: [
      '☀️','🌤️','⛅','🌥️','☁️',
      '🌦️','🌧️','⛈️','🌩️','🌨️',
      '❄️','🌬️','🌈','🌙','⭐',
      '✨','💫','🌟','🌠','🌌',
    ],
    diffs: [
      { index: 0, altEmoji: '🌝', hint: 'השמש השתנתה' },
      { index: 4, altEmoji: '🎈', hint: 'הענן השתנה' },
      { index: 9, altEmoji: '☃️', hint: 'השלג השתנה' },
      { index: 14, altEmoji: '🌑', hint: 'הכוכב השתנה' },
      { index: 17, altEmoji: '💥', hint: 'כוכב זוהר השתנה' },
    ],
  },
];

export const TIMER_START = 90;
export const DIFF_POINTS = 20;

/** Spoken forms (with niqqud) of each hint; hints stay plain because tests and logic match on them. */
export const SPOKEN_HINTS: Record<string, string> = {
  'העכבר השתנה': 'הָעַכְבָּר הִשְׁתַּנָּה',
  'הפנדה השתנתה': 'הַפַּנְדָּה הִשְׁתַּנְּתָה',
  'הפרה השתנתה': 'הַפָּרָה הִשְׁתַּנְּתָה',
  'הפינגווין השתנה': 'הַפִּינְגְּוִין הִשְׁתַּנָּה',
  'האפרוח השתנה': 'הָאֶפְרוֹחַ הִשְׁתַּנָּה',
  'הפיצה השתנתה': 'הַפִּיצָה הִשְׁתַּנְּתָה',
  'הקופסה השתנתה': 'הַקֻּפְסָה הִשְׁתַּנְּתָה',
  'הלביבות השתנו': 'הַלְּבִיבוֹת הִשְׁתַּנּוּ',
  'הבשר השתנה': 'הַבָּשָׂר הִשְׁתַּנָּה',
  'התירס השתנה': 'הַתִּירָס הִשְׁתַּנָּה',
  'העץ השתנה': 'הָעֵץ הִשְׁתַּנָּה',
  'הצמח השתנה': 'הַצֶּמַח הִשְׁתַּנָּה',
  'הזר השתנה': 'הַזֵּר הִשְׁתַּנָּה',
  'המונית השתנתה': 'הַמּוֹנִית הִשְׁתַּנְּתָה',
  'החתול השתנה': 'הֶחָתוּל הִשְׁתַּנָּה',
  'הדג השתנה': 'הַדָּג הִשְׁתַּנָּה',
  'התמנון השתנה': 'הַתַּמְנוּן הִשְׁתַּנָּה',
  'הצדפה השתנתה': 'הַצְּדָפָה הִשְׁתַּנְּתָה',
  'הלוויתן השתנה': 'הַלְוְיָתָן הִשְׁתַּנָּה',
  'הצב השתנה': 'הַצָּב הִשְׁתַּנָּה',
  'השמש השתנתה': 'הַשֶּׁמֶשׁ הִשְׁתַּנְּתָה',
  'הענן השתנה': 'הֶעָנָן הִשְׁתַּנָּה',
  'השלג השתנה': 'הַשֶּׁלֶג הִשְׁתַּנָּה',
  'הכוכב השתנה': 'הַכּוֹכָב הִשְׁתַּנָּה',
  'כוכב זוהר השתנה': 'כּוֹכָב זוֹהֵר הִשְׁתַּנָּה',
};

/** Scene name as a spoken "in the ..." phrase with the correct preposition. */
export const SPOKEN_SCENE_PHRASES: Record<string, string> = {
  'חיות': 'בַּחַיּוֹת', 'מטבח': 'בַּמִּטְבָּח', 'גן': 'בַּגַּן', 'ים': 'בַּיָּם', 'שמים': 'בַּשָּׁמַיִם',
};

/** "מְצָא …" count of differences: "שְׁנֵי הֶבְדֵּלִים", "חֲמִשָּׁה הֶבְדֵּלִים" (a bare "שְׁנַיִם" before the noun is wrong). */
export const spokenDiffCount = (n: number): string =>
  countNoun(n, { one: 'הֶבְדֵּל', many: 'הֶבְדֵּלִים', feminine: false });
