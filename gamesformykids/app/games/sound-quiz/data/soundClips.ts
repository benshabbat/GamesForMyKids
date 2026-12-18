export type SoundCategory = 'animals' | 'instruments' | 'nature' | 'household';

export interface SoundClip {
  id: string;
  name: string;       // Hebrew name (correct answer label)
  nameNikud?: string; // Name with nikud, for TTS only
  emoji: string;
  soundText: string;  // Hebrew onomatopoeia spoken by TTS
  category: SoundCategory;
}

export const SOUND_CLIPS: SoundClip[] = [
  // ── בעלי חיים ──────────────────────────────────────────────────────────────
  { id: 'a1',  name: 'חתול', nameNikud: 'חָתוּל',    emoji: '🐱', soundText: 'מיאו מיאו',       category: 'animals' },
  { id: 'a2',  name: 'כלב', nameNikud: 'כֶּלֶב',     emoji: '🐶', soundText: 'הב הב הב',        category: 'animals' },
  { id: 'a3',  name: 'פרה', nameNikud: 'פָּרָה',     emoji: '🐄', soundText: 'מוּ מוּ מוּ',      category: 'animals' },
  { id: 'a4',  name: 'דבורה', nameNikud: 'דְּבוֹרָה',   emoji: '🐝', soundText: 'בזז בזז',          category: 'animals' },
  { id: 'a5',  name: 'תרנגול', nameNikud: 'תַּרְנְגוֹל',  emoji: '🐓', soundText: 'קוקוריקו',          category: 'animals' },
  { id: 'a6',  name: 'צפרדע', nameNikud: 'צְפַרְדֵּעַ',   emoji: '🐸', soundText: 'קוואק קוואק',       category: 'animals' },
  { id: 'a7',  name: 'כבש', nameNikud: 'כֶּבֶשׂ',     emoji: '🐑', soundText: 'מֵה מֵה',           category: 'animals' },
  { id: 'a8',  name: 'נחש', nameNikud: 'נָחָשׁ',     emoji: '🐍', soundText: 'שששששש',            category: 'animals' },
  { id: 'a9',  name: 'ציפור', nameNikud: 'צִפּוֹר',   emoji: '🐦', soundText: 'צ\'יק צ\'יק',      category: 'animals' },
  { id: 'a10', name: 'סוס', nameNikud: 'סוּס',     emoji: '🐴', soundText: 'אִיִיִי',           category: 'animals' },
  { id: 'a11', name: 'קוף', nameNikud: 'קוֹף',     emoji: '🐒', soundText: 'אוּ אוּ אָה',       category: 'animals' },
  { id: 'a12', name: 'אריה', nameNikud: 'אַרְיֵה',    emoji: '🦁', soundText: 'רּוּוּאר',          category: 'animals' },

  // ── כלי נגינה ──────────────────────────────────────────────────────────────
  { id: 'i1',  name: 'תוף', nameNikud: 'תֹּף',     emoji: '🥁', soundText: 'בום בום צַק',       category: 'instruments' },
  { id: 'i2',  name: 'חצוצרה', nameNikud: 'חֲצוֹצְרָה',  emoji: '🎺', soundText: 'טָה טָה טָטָה',    category: 'instruments' },
  { id: 'i3',  name: 'גיטרה', nameNikud: 'גִּיטָרָה',   emoji: '🎸', soundText: 'לָה לָה לָה',       category: 'instruments' },
  { id: 'i4',  name: 'פסנתר', nameNikud: 'פְּסַנְתֵּר',   emoji: '🎹', soundText: 'דִינג דִינג דִינג', category: 'instruments' },
  { id: 'i5',  name: 'כינור', nameNikud: 'כִּנּוֹר',   emoji: '🎻', soundText: 'לִי לִי לִי',       category: 'instruments' },
  { id: 'i6',  name: 'סקסופון', nameNikud: 'סַקְסוֹפוֹן', emoji: '🎷', soundText: 'דוּ דוּ דוּ',        category: 'instruments' },
  { id: 'i7',  name: 'בנג\'ו',   emoji: '🪕', soundText: 'טְוַנְג טְוַנְג',     category: 'instruments' },
  { id: 'i9',  name: 'פעמון', nameNikud: 'פַּעֲמוֹן',   emoji: '🔔', soundText: 'דִּינְג דּוֹנְג',      category: 'instruments' },
  { id: 'i10', name: 'אקורדיון', nameNikud: 'אַקּוֹרְדְּיוֹן', emoji: '🪗', soundText: 'לָה לָה לָלָה',     category: 'instruments' },

  // ── טבע ────────────────────────────────────────────────────────────────────
  { id: 'n1',  name: 'גשם', nameNikud: 'גֶּשֶׁם',     emoji: '🌧️', soundText: 'טִיף טִיף טִיף',   category: 'nature' },
  { id: 'n2',  name: 'רעם', nameNikud: 'רַעַם',     emoji: '⛈️', soundText: 'בוּוּוּוּם',         category: 'nature' },
  { id: 'n3',  name: 'רוח', nameNikud: 'רוּחַ',     emoji: '💨', soundText: 'שׁוּוּוּוּ',          category: 'nature' },
  { id: 'n4',  name: 'ים', nameNikud: 'יָם',      emoji: '🌊', soundText: 'וּוּשׁ וּוּשׁ',       category: 'nature' },
  { id: 'n5',  name: 'צרצר', nameNikud: 'צְרָצַר',    emoji: '🦗', soundText: 'צְרְ צְרְ צְרְ',     category: 'nature' },
  { id: 'n6',  name: 'מפל', nameNikud: 'מַפָּל',     emoji: '🏞️', soundText: 'שַׁשׁשׁ שַׁשׁשׁ',     category: 'nature' },
  { id: 'n7',  name: 'אש', nameNikud: 'אֵשׁ',      emoji: '🔥', soundText: 'טַרַק טַרַק פִצ',    category: 'nature' },
  { id: 'n8',  name: 'סופה', nameNikud: 'סוּפָה',    emoji: '🌪️', soundText: 'וּוּוּוּוּ',           category: 'nature' },
  { id: 'n9',  name: 'קרח', nameNikud: 'קֶרַח',     emoji: '🧊', soundText: 'טְרִיק טְרִיק',       category: 'nature' },
  { id: 'n10', name: 'עץ', nameNikud: 'עֵץ',      emoji: '🌲', soundText: 'שְׁרִיקַת עָלִים',      category: 'nature' },

  // ── בית ────────────────────────────────────────────────────────────────────
  { id: 'h1',  name: 'שעון', nameNikud: 'שָׁעוֹן',    emoji: '⏰', soundText: 'טִיק טָק טִיק טָק',  category: 'household' },
  { id: 'h2',  name: 'טלפון', nameNikud: 'טֶלֶפוֹן',   emoji: '📱', soundText: 'טְרִינג טְרִינג',     category: 'household' },
  { id: 'h3',  name: 'דלת', nameNikud: 'דֶּלֶת',     emoji: '🚪', soundText: 'דַּנְג קְלִיק',          category: 'household' },
  { id: 'h4',  name: 'מטאטא', nameNikud: 'מַטְאֲטֵא',   emoji: '🧹', soundText: 'שְׁשְׁ שְׁשְׁ',          category: 'household' },
  { id: 'h5',  name: 'מקלדת', nameNikud: 'מִקְלֶדֶת',   emoji: '⌨️', soundText: 'טַק טַק טַק',         category: 'household' },
  { id: 'h6',  name: 'כיריים', nameNikud: 'כִּירַיִם',  emoji: '🍳', soundText: 'שִׁישׁ שִׁישׁ שִׁישׁ',    category: 'household' },
  { id: 'h7',  name: 'חשמלית', nameNikud: 'חַשְׁמַלִּית',  emoji: '🚋', soundText: 'דִינג דוֹנג',           category: 'household' },
  { id: 'h8',  name: 'מצלמה', nameNikud: 'מַצְלֵמָה',   emoji: '📷', soundText: 'קְלִיק קְלִיק',          category: 'household' },
  { id: 'h9',  name: 'מקלחת', nameNikud: 'מִקְלַחַת',   emoji: '🚿', soundText: 'שׁ שׁ שׁ שׁ',           category: 'household' },
  { id: 'h10', name: 'מכונת כביסה', nameNikud: 'מְכוֹנַת כְּבִיסָה', emoji: '🧺', soundText: 'גּוּרגּוּר שְׁ שְׁ', category: 'household' },
];

export const CATEGORY_LABELS: Record<SoundCategory, string> = {
  animals:     '🐾 בעלי חיים',
  instruments: '🎵 כלי נגינה',
  nature:      '🌿 טבע',
  household:   '🏠 בית',
};

export const SOUND_CATEGORIES: SoundCategory[] = ['animals', 'instruments', 'nature', 'household'];
