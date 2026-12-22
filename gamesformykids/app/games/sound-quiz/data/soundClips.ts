import { SOUNDS } from '@/lib/constants/recordedSounds';
import type { SoundFileSpec } from '@/lib/utils/audio/playSoundFile';

export type SoundCategory = 'animals' | 'instruments' | 'nature' | 'household';

export interface SoundClip {
  id: string;
  name: string;       // Hebrew name (correct answer label)
  nameNikud?: string; // Name with nikud, for TTS only
  emoji: string;
  /** The recording the child hears (public/sounds). */
  sound: SoundFileSpec;
  category: SoundCategory;
}

/**
 * Only things there is a real recording of: a robot voice saying "הב הב" next to a real
 * bark gives the answer away, so instruments with no recording (trumpet, violin, saxophone,
 * accordion) and popcorn are not in the quiz.
 */
export const SOUND_CLIPS: SoundClip[] = [
  // ── בעלי חיים ──────────────────────────────────────────────────────────────
  { id: 'a1',  name: 'חתול', nameNikud: 'חָתוּל',      emoji: '🐱', sound: SOUNDS.cat,      category: 'animals' },
  { id: 'a2',  name: 'כלב', nameNikud: 'כֶּלֶב',       emoji: '🐶', sound: SOUNDS.dog,      category: 'animals' },
  { id: 'a3',  name: 'פרה', nameNikud: 'פָּרָה',       emoji: '🐄', sound: SOUNDS.cow,      category: 'animals' },
  { id: 'a4',  name: 'דבורה', nameNikud: 'דְּבוֹרָה',    emoji: '🐝', sound: SOUNDS.bee,      category: 'animals' },
  { id: 'a5',  name: 'תרנגול', nameNikud: 'תַּרְנְגוֹל',  emoji: '🐓', sound: SOUNDS.rooster,  category: 'animals' },
  { id: 'a6',  name: 'צפרדע', nameNikud: 'צְפַרְדֵּעַ',   emoji: '🐸', sound: SOUNDS.frog,     category: 'animals' },
  { id: 'a7',  name: 'כבש', nameNikud: 'כֶּבֶשׂ',       emoji: '🐑', sound: SOUNDS.sheep,    category: 'animals' },
  { id: 'a8',  name: 'נחש', nameNikud: 'נָחָשׁ',       emoji: '🐍', sound: SOUNDS.snake,    category: 'animals' },
  { id: 'a9',  name: 'ציפור', nameNikud: 'צִפּוֹר',     emoji: '🐦', sound: SOUNDS.bird,     category: 'animals' },
  { id: 'a10', name: 'סוס', nameNikud: 'סוּס',        emoji: '🐴', sound: SOUNDS.horse,    category: 'animals' },
  { id: 'a11', name: 'קוף', nameNikud: 'קוֹף',        emoji: '🐒', sound: SOUNDS.monkey,   category: 'animals' },
  { id: 'a12', name: 'אריה', nameNikud: 'אַרְיֵה',      emoji: '🦁', sound: SOUNDS.lion,     category: 'animals' },
  { id: 'a13', name: 'ברווז', nameNikud: 'בַּרְוָז',     emoji: '🦆', sound: SOUNDS.duck,     category: 'animals' },
  { id: 'a14', name: 'חזיר', nameNikud: 'חֲזִיר',       emoji: '🐷', sound: SOUNDS.pig,      category: 'animals' },
  { id: 'a15', name: 'ינשוף', nameNikud: 'יַנְשׁוּף',     emoji: '🦉', sound: SOUNDS.owl,      category: 'animals' },
  { id: 'a16', name: 'פיל', nameNikud: 'פִּיל',        emoji: '🐘', sound: SOUNDS.elephant, category: 'animals' },
  { id: 'a17', name: 'זאב', nameNikud: 'זְאֵב',        emoji: '🐺', sound: SOUNDS.wolf,     category: 'animals' },

  // ── כלי נגינה ──────────────────────────────────────────────────────────────
  { id: 'i1',  name: 'תוף', nameNikud: 'תֹּף',         emoji: '🥁', sound: SOUNDS.drum,     category: 'instruments' },
  { id: 'i3',  name: 'גיטרה', nameNikud: 'גִּיטָרָה',     emoji: '🎸', sound: SOUNDS.guitar,   category: 'instruments' },
  { id: 'i4',  name: 'פסנתר', nameNikud: 'פְּסַנְתֵּר',    emoji: '🎹', sound: SOUNDS.piano,    category: 'instruments' },
  { id: 'i7',  name: 'בנג\'ו',                         emoji: '🪕', sound: SOUNDS.banjo,    category: 'instruments' },
  { id: 'i9',  name: 'פעמון', nameNikud: 'פַּעֲמוֹן',     emoji: '🔔', sound: SOUNDS.bell,     category: 'instruments' },

  // ── טבע ────────────────────────────────────────────────────────────────────
  { id: 'n1',  name: 'גשם', nameNikud: 'גֶּשֶׁם',       emoji: '🌧️', sound: SOUNDS.rain,     category: 'nature' },
  { id: 'n2',  name: 'רעם', nameNikud: 'רַעַם',        emoji: '⛈️', sound: SOUNDS.thunder,  category: 'nature' },
  { id: 'n3',  name: 'רוח', nameNikud: 'רוּחַ',        emoji: '💨', sound: SOUNDS.wind,     category: 'nature' },
  { id: 'n4',  name: 'ים', nameNikud: 'יָם',          emoji: '🌊', sound: SOUNDS.sea,      category: 'nature' },
  { id: 'n5',  name: 'צרצר', nameNikud: 'צְרָצַר',      emoji: '🦗', sound: SOUNDS.cricket,  category: 'nature' },
  { id: 'n6',  name: 'נחל', nameNikud: 'נַחַל',        emoji: '🏞️', sound: SOUNDS.stream,   category: 'nature' },
  { id: 'n7',  name: 'אש', nameNikud: 'אֵשׁ',          emoji: '🔥', sound: SOUNDS.fire,     category: 'nature' },
  { id: 'n9',  name: 'קרח', nameNikud: 'קֶרַח',        emoji: '🧊', sound: SOUNDS.ice,      category: 'nature' },

  // ── בית ────────────────────────────────────────────────────────────────────
  { id: 'h1',  name: 'שעון', nameNikud: 'שָׁעוֹן',      emoji: '⏰', sound: SOUNDS.clock,          category: 'household' },
  { id: 'h2',  name: 'טלפון', nameNikud: 'טֶלֶפוֹן',     emoji: '📱', sound: SOUNDS.phone,          category: 'household' },
  { id: 'h3',  name: 'דלת', nameNikud: 'דֶּלֶת',        emoji: '🚪', sound: SOUNDS.doorCreak,      category: 'household' },
  { id: 'h4',  name: 'מטאטא', nameNikud: 'מַטְאֲטֵא',     emoji: '🧹', sound: SOUNDS.broom,          category: 'household' },
  { id: 'h6',  name: 'מחבת', nameNikud: 'מַחֲבַת',      emoji: '🍳', sound: SOUNDS.pan,            category: 'household' },
  { id: 'h7',  name: 'קומקום', nameNikud: 'קֻמְקוּם',    emoji: '🫖', sound: SOUNDS.kettle,         category: 'household' },
  { id: 'h8',  name: 'מצלמה', nameNikud: 'מַצְלֵמָה',     emoji: '📷', sound: SOUNDS.camera,         category: 'household' },
  { id: 'h9',  name: 'מקלחת', nameNikud: 'מִקְלַחַת',     emoji: '🚿', sound: SOUNDS.shower,         category: 'household' },
  { id: 'h10', name: 'מכונת כביסה', nameNikud: 'מְכוֹנַת כְּבִיסָה', emoji: '🧺', sound: SOUNDS.washingMachine, category: 'household' },
];

export const CATEGORY_LABELS: Record<SoundCategory, string> = {
  animals:     '🐾 בעלי חיים',
  instruments: '🎵 כלי נגינה',
  nature:      '🌿 טבע',
  household:   '🏠 בית',
};

export const SOUND_CATEGORIES: SoundCategory[] = ['animals', 'instruments', 'nature', 'household'];
